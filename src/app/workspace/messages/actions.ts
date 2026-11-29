'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/utils/supabase/server';

const markReadSchema = z.object({
  id: z.string().uuid('معرف الرسالة غير صالح'),
});

async function getAuthorizedSalesOrAdmin() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: 'يرجى تسجيل الدخول أولاً' as const };

  const { data: profile } = await supabase
    .from('users')
    .select('factory_id, role')
    .eq('id', user.id)
    .single();

  if (!profile || (profile.role !== 'admin' && profile.role !== 'sales')) {
    return { error: 'صلاحية صندوق الرسائل للأدمن والمبيعات فقط' as const };
  }

  return { supabase, profile };
}

export async function markMessageReadAction(input: { id: string }) {
  const parsed = markReadSchema.safeParse(input);
  if (!parsed.success) return { error: 'معرف الرسالة غير صالح' };

  const auth = await getAuthorizedSalesOrAdmin();
  if ('error' in auth) return { error: auth.error };

  const { error } = await auth.supabase
    .from('customer_messages')
    .update({ is_read: true })
    .eq('id', parsed.data.id)
    .eq('factory_id', auth.profile.factory_id);

  if (error) return { error: 'تعذر تحديث حالة الرسالة' };

  revalidatePath('/workspace/messages');
  return { success: true };
}

export async function markAllMessagesReadAction() {
  const auth = await getAuthorizedSalesOrAdmin();
  if ('error' in auth) return { error: auth.error };

  const { error } = await auth.supabase
    .from('customer_messages')
    .update({ is_read: true })
    .eq('factory_id', auth.profile.factory_id)
    .eq('is_read', false);

  if (error) return { error: 'تعذر تحديث الرسائل' };

  revalidatePath('/workspace/messages');
  return { success: true };
}