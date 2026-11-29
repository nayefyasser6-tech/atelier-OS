'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/utils/supabase/server';
import { CUTTER_ALLOWED_STATUSES } from '@/lib/constants/order-status';

const updateCutterStatusSchema = z.object({
  orderId: z.string().uuid('معرّف الطلب غير صالح'),
  status: z.enum(CUTTER_ALLOWED_STATUSES, {
    message: 'حالة القص المختارة غير صالحة',
  }),
});

export interface UpdateCutterStatusResult {
  success: boolean;
  error?: string;
}

export async function updateCutterStatusAction(input: {
  orderId: string;
  status: string;
}): Promise<UpdateCutterStatusResult> {
  const parsed = updateCutterStatusSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? 'بيانات غير صالحة',
    };
  }

  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: 'يجب تسجيل الدخول أولاً' };
  }

  const { data: profile, error: profileError } = await supabase
    .from('users')
    .select('role, factory_id, full_name')
    .eq('id', user.id)
    .single();

  if (profileError || !profile) {
    return { success: false, error: 'تعذر التحقق من صلاحيات المستخدم' };
  }

  if (profile.role !== 'admin' && profile.role !== 'cutter') {
    return {
      success: false,
      error: 'هذه الصلاحية مخصصة للمُفصّل أو الإدارة فقط',
    };
  }

  const { orderId, status } = parsed.data;

  const { data: existingOrder, error: fetchError } = await supabase
    .from('orders')
    .select('status')
    .eq('id', orderId)
    .eq('factory_id', profile.factory_id)
    .single();

  if (fetchError || !existingOrder) {
    return { success: false, error: 'تعذر العثور على الطلب' };
  }

  const lockedStatuses = [
    'cut_done',
    'sewing',
    'embellishment',
    'final_qc',
    'ready',
    'delivered',
  ];

  if (lockedStatuses.includes(existingOrder.status)) {
    return {
      success: false,
      error: 'الطلب دخل سجل (تم القص) ولا يمكن التراجع عنه',
    };
  }

  const updatePayload: { status: string; cut_by?: string } = { status };
  if (status === 'cut_done') {
    updatePayload.cut_by = profile.full_name || 'المُفصّل';
  }

  const { error: updateError } = await supabase
    .from('orders')
    .update(updatePayload)
    .eq('id', orderId)
    .eq('factory_id', profile.factory_id);

  if (updateError) {
    return {
      success: false,
      error: 'حدث خطأ أثناء تحديث حالة الطلب',
    };
  }

  revalidatePath('/workspace/cutter');
  revalidatePath('/workspace/tailor');
  revalidatePath('/workspace');
  revalidatePath('/workspace/calendar');
  revalidatePath(`/workspace/orders/${orderId}`);

  return { success: true };
}