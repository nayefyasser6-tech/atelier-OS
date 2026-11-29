'use server';

import { revalidatePath } from 'next/cache';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { createClient } from '@/utils/supabase/server';

export type FactoryLanguage = 'ar' | 'tr' | 'en';

export async function updateFactoryLanguageAction(
  language: FactoryLanguage
): Promise<{ success: boolean; error?: string }> {
  if (!['ar', 'tr', 'en'].includes(language)) {
    return { success: false, error: 'اللغة المختارة غير صالحة.' };
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { success: false, error: 'يجب تسجيل الدخول أولاً.' };
  }

  const { data: profile } = await supabase
    .from('users')
    .select('role, factory_id')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'admin' || !profile.factory_id) {
    return { success: false, error: 'هذه الصلاحية حصرية لصاحب المصنع فقط.' };
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    return { success: false, error: 'إعدادات الخادم غير مكتملة.' };
  }

  const adminClient = createSupabaseAdmin(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { error } = await adminClient
    .from('factories')
    .update({ language })
    .eq('id', profile.factory_id);

  if (error) {
    return { success: false, error: 'تعذر حفظ اللغة في قاعدة البيانات.' };
  }

  revalidatePath('/workspace', 'layout');
  revalidatePath('/workspace/admin');
  return { success: true };
}