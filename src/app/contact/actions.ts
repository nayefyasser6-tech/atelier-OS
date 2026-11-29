'use server';

import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { contactFormSchema } from '@/lib/validations/contact';

export interface ContactActionState {
  success: boolean;
  error?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatWhatsAppNumber(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('00')) {
    return digits.slice(2);
  }
  return digits;
}

export async function submitContactAction(
  formData: FormData
): Promise<ContactActionState> {
  const rawData = {
    name: String(formData.get('name') ?? ''),
    factoryName: String(formData.get('factoryName') ?? ''),
    email: String(formData.get('email') ?? ''),
    phone: String(formData.get('phone') ?? ''),
    message: String(formData.get('message') ?? ''),
  };

  const parsed = contactFormSchema.safeParse(rawData);
  if (!parsed.success) {
    const firstError =
      parsed.error.issues[0]?.message || 'يرجى التأكد من صحة البيانات المدخلة.';
    return { success: false, error: firstError };
  }

  const { name, factoryName, email, phone, message } = parsed.data;
  const normalizedEmail = email.toLowerCase();

  let clientStatusBlock = '<b>الحالة:</b> زائر جديد (غير مسجل في المنصة)';
  let isRegisteredClient = false;
  let matchedFactoryId: string | null = null;
  let resolvedFactoryName = factoryName || '';

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && serviceRoleKey) {
    try {
      const adminClient = createSupabaseAdmin(supabaseUrl, serviceRoleKey, {
        auth: { autoRefreshToken: false, persistSession: false },
      });

      const { data: usersList } = await adminClient.auth.admin.listUsers({
        perPage: 1000,
      });

      const matchedAuthUser = usersList?.users?.find(
        (u) => u.email?.toLowerCase() === normalizedEmail
      );

      if (matchedAuthUser) {
        isRegisteredClient = true;
        const { data: appUser } = await adminClient
          .from('users')
          .select('factory_id, role, full_name')
          .eq('id', matchedAuthUser.id)
          .maybeSingle();

        if (appUser?.factory_id) {
          matchedFactoryId = appUser.factory_id;
          const { data: factory } = await adminClient
            .from('factories')
            .select('name, subscription_status, trial_ends_at')
            .eq('id', appUser.factory_id)
            .maybeSingle();

          const dbFactoryName = factory?.name || 'غير محدد';
          if (!resolvedFactoryName) resolvedFactoryName = dbFactoryName;
          const subStatus = factory?.subscription_status || 'غير معروف';
          const trialEnd = factory?.trial_ends_at
            ? new Date(factory.trial_ends_at).toLocaleDateString('en-GB')
            : '-';

          clientStatusBlock = [
            '<b>الحالة:</b> عميل مسجل في المنصة',
            `<b>المصنع المسجل:</b> ${escapeHtml(dbFactoryName)}`,
            `<b>دور المستخدم:</b> ${escapeHtml(appUser.role || '-')}`,
            `<b>حالة الاشتراك:</b> ${escapeHtml(subStatus)} (ينتهي: ${escapeHtml(trialEnd)})`,
          ].join('\n');
        } else {
          clientStatusBlock = '<b>الحالة:</b> حساب مسجل (بدون مصنع مرتبط)';
        }
      }

      // حفظ الرسالة في جدول support_messages لعرضها في لوحة /super-admin
      await adminClient.from('support_messages').insert({
        name,
        factory_name: resolvedFactoryName || null,
        email: normalizedEmail,
        phone,
        message,
        is_registered_client: isRegisteredClient,
        matched_factory_id: matchedFactoryId,
        status: 'new',
      });
    } catch (dbErr) {
      console.error('Contact DB lookup/insert error:', dbErr);
    }
  }

  // إرسال الإشعار الفوري إلى تليجرام
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return {
      success: false,
      error: 'إعدادات الإرسال غير مكتملة حالياً. يرجى المحاولة لاحقاً.',
    };
  }

  const waDigits = formatWhatsAppNumber(phone);
  const waLink = `https://wa.me/${waDigits}`;

  const telegramText = [
    '<b>رسالة جديدة من صفحة تواصل معنا - مَشغَل OS</b>',
    '────────────────────',
    clientStatusBlock,
    '────────────────────',
    `<b>الاسم:</b> ${escapeHtml(name)}`,
    `<b>اسم المصنع (المُدخل):</b> ${escapeHtml(factoryName || 'لم يُذكر')}`,
    `<b>البريد الإلكتروني:</b> ${escapeHtml(email)}`,
    `<b>رقم الهاتف:</b> ${escapeHtml(phone)}`,
    '',
    '<b>الرسالة:</b>',
    escapeHtml(message),
    '────────────────────',
    `<a href="${waLink}">الرد المباشر عبر واتساب</a>`,
  ].join('\n');

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: telegramText,
          parse_mode: 'HTML',
          disable_web_page_preview: true,
        }),
      }
    );

    if (!response.ok) {
      const errBody = await response.text();
      console.error('Telegram API error:', errBody);
      return {
        success: false,
        error: 'تعذر إرسال الرسالة حالياً. يرجى المحاولة مرة أخرى.',
      };
    }

    return { success: true };
  } catch (err) {
    console.error('Telegram fetch error:', err);
    return {
      success: false,
      error: 'حدث خطأ في الاتصال. يرجى المحاولة مرة أخرى.',
    };
  }
}