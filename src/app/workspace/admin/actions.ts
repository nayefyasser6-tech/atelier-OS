'use server';

import { revalidatePath } from 'next/cache';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { createClient } from '@/utils/supabase/server';
import {
  createWorkerSchema,
  toggleQcSchema,
  deleteWorkerSchema,
} from '@/lib/validations/team';

function getAdminClient() {
  return createSupabaseAdmin(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

async function verifyAdminSession() {
  const supabase = createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: 'يرجى تسجيل الدخول أولاً.' as const };
  }

  const { data: profile, error: profileError } = await supabase
    .from('users')
    .select('id, role, factory_id')
    .eq('id', user.id)
    .single();

  if (profileError || !profile || profile.role !== 'admin') {
    return { error: 'هذه الصلاحية محصورة بصاحب المصنع (الأدمن) فقط.' as const };
  }

  return { user, profile };
}

export async function createWorkerAction(input: {
  full_name: string;
  email: string;
  password: string;
  role: string;
  can_final_qc?: boolean;
}) {
  const session = await verifyAdminSession();
  if ('error' in session) {
    return { success: false, error: session.error };
  }

  const parsed = createWorkerSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || 'بيانات غير صالحة.',
    };
  }

  const { full_name, email, password, role, can_final_qc } = parsed.data;
  const finalQcAllowed = role === 'embellisher' ? Boolean(can_final_qc) : false;

  const adminSupabase = getAdminClient();

  // 1. إنشاء الحساب في Supabase Auth
  const { data: createdAuth, error: createAuthError } =
    await adminSupabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      user_metadata: {
        full_name,
        role,
        factory_id: session.profile.factory_id,
      },
    });

  if (createAuthError || !createdAuth.user) {
    const msg = createAuthError?.message?.toLowerCase().includes('already')
      ? 'هذا الإيميل مستخدم مسبقاً، يرجى إضافة رقم أو تعديله قليلاً.'
      : 'تعذر إنشاء حساب العامل. يرجى المحاولة مرة أخرى.';
    return { success: false, error: msg };
  }

  // 2. إدراج العامل في جدول users مع حفظ بيانات الدخول لمرجعية الأدمن
  const { error: insertError } = await adminSupabase.from('users').insert({
    id: createdAuth.user.id,
    factory_id: session.profile.factory_id,
    full_name,
    role,
    can_final_qc: finalQcAllowed,
    login_email: email,
    login_password: password,
  });

  if (insertError) {
    await adminSupabase.auth.admin.deleteUser(createdAuth.user.id);
    return {
      success: false,
      error: 'حدث خطأ أثناء ربط العامل بالمصنع.',
    };
  }

  revalidatePath('/workspace/admin');
  return {
    success: true,
    worker: {
      id: createdAuth.user.id,
      full_name,
      email,
      password,
      role,
      can_final_qc: finalQcAllowed,
    },
  };
}

export async function toggleEmbellisherQcAction(input: {
  userId: string;
  canFinalQc: boolean;
}) {
  const session = await verifyAdminSession();
  if ('error' in session) {
    return { success: false, error: session.error };
  }

  const parsed = toggleQcSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: 'بيانات غير صالحة.' };
  }

  const adminSupabase = getAdminClient();

  const { data: targetUser, error: fetchError } = await adminSupabase
    .from('users')
    .select('id, role, factory_id')
    .eq('id', parsed.data.userId)
    .eq('factory_id', session.profile.factory_id)
    .single();

  if (fetchError || !targetUser) {
    return { success: false, error: 'الموظف غير موجود في هذا المصنع.' };
  }

  if (targetUser.role !== 'embellisher') {
    return {
      success: false,
      error: 'صلاحية الفحص الأخير (سون كونترول) محصورة بقسم التزيين فقط.',
    };
  }

  const { error: updateError } = await adminSupabase
    .from('users')
    .update({ can_final_qc: parsed.data.canFinalQc })
    .eq('id', parsed.data.userId)
    .eq('factory_id', session.profile.factory_id);

  if (updateError) {
    return { success: false, error: 'تعذر تحديث صلاحية الفحص الأخير.' };
  }

  revalidatePath('/workspace/admin');
  return { success: true };
}

export async function deleteWorkerAction(input: { userId: string }) {
  const session = await verifyAdminSession();
  if ('error' in session) {
    return { success: false, error: session.error };
  }

  const parsed = deleteWorkerSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: 'معرّف غير صالح.' };
  }

  if (parsed.data.userId === session.user.id) {
    return { success: false, error: 'لا يمكنك حذف حسابك الشخصي كأدمن.' };
  }

  const adminSupabase = getAdminClient();

  const { data: targetUser, error: fetchError } = await adminSupabase
    .from('users')
    .select('id, factory_id')
    .eq('id', parsed.data.userId)
    .eq('factory_id', session.profile.factory_id)
    .single();

  if (fetchError || !targetUser) {
    return { success: false, error: 'الموظف غير موجود في هذا المصنع.' };
  }

  const { error: dbDeleteError } = await adminSupabase
    .from('users')
    .delete()
    .eq('id', parsed.data.userId)
    .eq('factory_id', session.profile.factory_id);

  if (dbDeleteError) {
    return { success: false, error: 'تعذر حذف الموظف من قاعدة البيانات.' };
  }

  await adminSupabase.auth.admin.deleteUser(parsed.data.userId);

  revalidatePath('/workspace/admin');
  return { success: true };
}