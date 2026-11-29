'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { createClient } from '@/utils/supabase/server';

async function verifySuperAdmin() {
  const superAdminEmail = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
  if (!superAdminEmail) {
    throw new Error('SUPER_ADMIN_EMAIL غير مضبوط في متغيرات البيئة.');
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.email?.toLowerCase() !== superAdminEmail) {
    throw new Error('غير مصرح لك بتنفيذ هذا الإجراء.');
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error('إعدادات الخادم غير مكتملة.');
  }

  return createSupabaseAdmin(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

export async function extendFactorySubscriptionAction(
  factoryId: string,
  daysToAdd: number
): Promise<{ success: boolean; error?: string }> {
  try {
    const adminClient = await verifySuperAdmin();

    const { data: factory, error: fetchError } = await adminClient
      .from('factories')
      .select('trial_ends_at')
      .eq('id', factoryId)
      .single();

    if (fetchError || !factory) {
      return { success: false, error: 'المصنع غير موجود.' };
    }

    const now = new Date();
    const currentEnd = factory.trial_ends_at ? new Date(factory.trial_ends_at) : now;
    const baseDate = currentEnd > now ? currentEnd : now;
    const newEnd = new Date(baseDate.getTime() + daysToAdd * 24 * 60 * 60 * 1000);

    const { error: updateError } = await adminClient
      .from('factories')
      .update({
        subscription_status: 'active',
        trial_ends_at: newEnd.toISOString(),
      })
      .eq('id', factoryId);

    if (updateError) {
      return { success: false, error: 'تعذر تحديث الاشتراك.' };
    }

    revalidatePath('/super-admin');
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'حدث خطأ غير متوقع.',
    };
  }
}

export async function suspendFactorySubscriptionAction(
  factoryId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const adminClient = await verifySuperAdmin();
    const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const { error: updateError } = await adminClient
      .from('factories')
      .update({
        subscription_status: 'expired',
        trial_ends_at: yesterday.toISOString(),
      })
      .eq('id', factoryId);

    if (updateError) {
      return { success: false, error: 'تعذر إيقاف الاشتراك.' };
    }

    revalidatePath('/super-admin');
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'حدث خطأ غير متوقع.',
    };
  }
}

export async function deleteFactoryAction(
  factoryId: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const adminClient = await verifySuperAdmin();

    const { error } = await adminClient
      .from('factories')
      .delete()
      .eq('id', factoryId);

    if (error) {
      return { success: false, error: 'تعذر حذف المصنع. تأكد من عدم وجود قيود مرتبطة.' };
    }

    revalidatePath('/super-admin');
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'حدث خطأ غير متوقع.',
    };
  }
}

export async function markSupportMessageResolvedAction(
  messageId: string,
  newStatus: 'new' | 'resolved'
): Promise<{ success: boolean; error?: string }> {
  try {
    const adminClient = await verifySuperAdmin();

    const { error } = await adminClient
      .from('support_messages')
      .update({ status: newStatus })
      .eq('id', messageId);

    if (error) {
      return { success: false, error: 'تعذر تحديث حالة الرسالة.' };
    }

    revalidatePath('/super-admin');
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'حدث خطأ غير متوقع.',
    };
  }
}

export async function sendPlatformMessageAction(
  factoryId: string | null,
  title: string,
  body: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const adminClient = await verifySuperAdmin();

    if (!title.trim() || !body.trim()) {
      return { success: false, error: 'يرجى كتابة عنوان ونص الرسالة.' };
    }

    const { error } = await adminClient.from('platform_messages').insert({
      factory_id: factoryId || null,
      title: title.trim(),
      body: body.trim(),
      is_read: false,
    });

    if (error) {
      return { success: false, error: 'تعذر إرسال الإشعار.' };
    }

    revalidatePath('/super-admin');
    revalidatePath('/workspace/admin');
    return { success: true };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'حدث خطأ غير متوقع.',
    };
  }
}

export async function superAdminLogoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/login');
}