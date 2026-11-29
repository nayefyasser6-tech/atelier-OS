'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/utils/supabase/server';

const orderIdSchema = z.object({
  orderId: z.string().uuid('معرّف الطلب غير صالح'),
});

async function verifySalesOrAdmin() {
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

  if (
    profileError ||
    !profile ||
    (profile.role !== 'admin' && profile.role !== 'sales')
  ) {
    return {
      error: 'هذه الصلاحية محصورة بصاحب المصنع والمبيعات فقط.' as const,
    };
  }

  return { supabase, profile };
}

export async function markOrderDeliveredAction(input: { orderId: string }) {
  const session = await verifySalesOrAdmin();
  if ('error' in session) {
    return { success: false, error: session.error };
  }

  const parsed = orderIdSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: 'معرّف الطلب غير صالح.' };
  }

  const { error } = await session.supabase
    .from('orders')
    .update({
      status: 'delivered',
      is_fitting_rework: false,
    })
    .eq('id', parsed.data.orderId)
    .eq('factory_id', session.profile.factory_id);

  if (error) {
    return { success: false, error: 'تعذر أرشفة الطلب. يرجى المحاولة مجدداً.' };
  }

  revalidatePath('/workspace');
  revalidatePath(`/workspace/orders/${parsed.data.orderId}`);
  revalidatePath('/workspace/admin');

  return { success: true };
}

export async function deleteOrderAction(input: { orderId: string }) {
  const session = await verifySalesOrAdmin();
  if ('error' in session) {
    return { success: false, error: session.error };
  }

  const parsed = orderIdSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: 'معرّف الطلب غير صالح.' };
  }

  const { supabase, profile } = session;
  const { orderId } = parsed.data;

  // حذف البروفات والرسائل المرتبطة بالطلب أولاً لضمان عدم وجود تعارض مفاتيح
  await supabase
    .from('fittings_history')
    .delete()
    .eq('order_id', orderId)
    .eq('factory_id', profile.factory_id);

  await supabase
    .from('customer_messages')
    .delete()
    .eq('order_id', orderId)
    .eq('factory_id', profile.factory_id);

  // حذف الطلب نهائياً
  const { error } = await supabase
    .from('orders')
    .delete()
    .eq('id', orderId)
    .eq('factory_id', profile.factory_id);

  if (error) {
    return { success: false, error: 'تعذر حذف الطلب نهائياً.' };
  }

  revalidatePath('/workspace');
  revalidatePath('/workspace/admin');

  return { success: true };
}