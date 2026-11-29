'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/utils/supabase/server';

const productionActionSchema = z.object({
  orderId: z.string().uuid('معرّف الطلب غير صالح'),
  action: z.enum([
    'start_sewing',
    'finish_sewing',
    'start_embellishment',
    'finish_embellishment',
    'pass_final_qc',
    'send_to_fitting_rework',
  ]),
});

export type ProductionActionType = z.infer<typeof productionActionSchema>['action'];

export async function performProductionAction(input: {
  orderId: string;
  action: ProductionActionType;
}): Promise<{ success: boolean; error?: string }> {
  const parsed = productionActionSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, error: 'بيانات العملية غير صالحة.' };
  }

  const { orderId, action } = parsed.data;
  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: 'يجب تسجيل الدخول أولاً.' };
  }

  const { data: profile, error: profileError } = await supabase
    .from('users')
    .select('factory_id, role, full_name, can_final_qc')
    .eq('id', user.id)
    .single();

  if (profileError || !profile?.factory_id) {
    return { success: false, error: 'تعذر التحقق من صلاحيات المستخدم.' };
  }

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('id, status, factory_id, embellished_by')
    .eq('id', orderId)
    .eq('factory_id', profile.factory_id)
    .single();

  if (orderError || !order) {
    return { success: false, error: 'الطلب غير موجود أو لا يتبع لمصنعك.' };
  }

  const workerName = profile.full_name || 'موظف';
  const role = profile.role;
  const canFinalQc = Boolean(profile.can_final_qc);

  const updatePayload: Record<string, string | boolean | null> = {};

  if (action === 'start_sewing') {
    if (role !== 'admin' && role !== 'tailor') {
      return { success: false, error: 'هذه العملية متاحة للخياط فقط.' };
    }
    if (order.status !== 'cut_done') {
      return { success: false, error: 'الطلب ليس في مرحلة انتظار الخياطة.' };
    }
    updatePayload.status = 'sewing';
    updatePayload.sewn_by = workerName;
  } else if (action === 'finish_sewing') {
    if (role !== 'admin' && role !== 'tailor') {
      return { success: false, error: 'هذه العملية متاحة للخياط فقط.' };
    }
    if (order.status !== 'sewing') {
      return { success: false, error: 'يجب بدء الخياطة أولاً.' };
    }
    updatePayload.status = 'embellishment';
    updatePayload.sewn_by = workerName;
  } else if (action === 'start_embellishment') {
    if (role !== 'admin' && role !== 'embellisher') {
      return { success: false, error: 'هذه العملية متاحة للمزيّن فقط.' };
    }
    if (order.status !== 'embellishment') {
      return { success: false, error: 'الطلب ليس في مرحلة التزيين.' };
    }
    updatePayload.embellished_by = workerName;
  } else if (action === 'finish_embellishment') {
    if (role !== 'admin' && role !== 'embellisher') {
      return { success: false, error: 'هذه العملية متاحة للمزيّن فقط.' };
    }
    if (order.status !== 'embellishment') {
      return { success: false, error: 'الطلب ليس في مرحلة التزيين.' };
    }
    updatePayload.status = 'final_qc';
    updatePayload.embellished_by = order.embellished_by || workerName;
  } else if (action === 'pass_final_qc') {
    if (role !== 'admin' && !(role === 'embellisher' && canFinalQc)) {
      return { success: false, error: 'لا تملك صلاحية اعتماد الفحص الأخير.' };
    }
    if (order.status !== 'final_qc') {
      return { success: false, error: 'الطلب ليس في مرحلة الفحص الأخير.' };
    }
    updatePayload.status = 'ready';
    updatePayload.is_fitting_rework = false;
    updatePayload.qc_checked_by = workerName;
    updatePayload.qc_checked_at = new Date().toISOString();
  } else if (action === 'send_to_fitting_rework') {
    if (role !== 'admin' && role !== 'sales') {
      return { success: false, error: 'هذه العملية متاحة للأدمن والمبيعات فقط.' };
    }
    updatePayload.status = 'cut_done';
    updatePayload.is_fitting_rework = true;
  }

  const { error: updateError } = await supabase
    .from('orders')
    .update(updatePayload)
    .eq('id', orderId)
    .eq('factory_id', profile.factory_id);

  if (updateError) {
    return { success: false, error: 'حدث خطأ أثناء تحديث حالة الطلب.' };
  }

  revalidatePath(`/workspace/orders/${orderId}`);
  revalidatePath('/workspace/tailor');
  revalidatePath('/workspace/embellishment');
  revalidatePath('/workspace');

  return { success: true };
}