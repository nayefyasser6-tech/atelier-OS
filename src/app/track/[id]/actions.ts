'use server';

import { z } from 'zod';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';

const sendMessageSchema = z.object({
  orderId: z.string().uuid('معرف الطلب غير صالح'),
  message: z
    .string()
    .trim()
    .min(2, 'يرجى كتابة رسالتك أولاً')
    .max(600, 'الرسالة طويلة جداً (الحد الأقصى 600 حرف)'),
});

function getAdminClient() {
  return createSupabaseAdmin(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { persistSession: false } }
  );
}

export async function sendCustomerMessageAction(input: {
  orderId: string;
  message: string;
}) {
  const parsed = sendMessageSchema.safeParse(input);
  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message || 'الرسالة غير صالحة',
    };
  }

  const supabase = getAdminClient();

  // التحقق من وجود الطلب وجلب factory_id واسم الزبونة من الخادم مباشرة
  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('id, factory_id, customer_name')
    .eq('id', parsed.data.orderId)
    .single();

  if (orderError || !order) {
    return { error: 'تعذر العثور على هذا الطلب' };
  }

  const { error: insertError } = await supabase
    .from('customer_messages')
    .insert({
      factory_id: order.factory_id,
      order_id: order.id,
      customer_name: order.customer_name,
      message: parsed.data.message,
      is_read: false,
    });

  if (insertError) {
    return { error: 'تعذر إرسال الرسالة، يرجى المحاولة مرة أخرى' };
  }

  return { success: true };
}