'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/utils/supabase/server';
import { createFittingSchema, type CreateFittingInput } from '@/lib/validations/fitting';

export type FittingActionResult =
  | { success: true }
  | { success: false; error: string };

export async function createFittingAction(
  input: CreateFittingInput
): Promise<FittingActionResult> {
  const parsed = createFittingSchema.safeParse(input);
  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message || 'بيانات البروفا غير صالحة';
    return { success: false, error: firstError };
  }

  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: 'يجب تسجيل الدخول أولاً' };
  }

  const { data: userProfile, error: profileError } = await supabase
    .from('users')
    .select('role, factory_id')
    .eq('id', user.id)
    .single();

  if (profileError || !userProfile?.factory_id) {
    return { success: false, error: 'تعذر التحقق من بيانات المصنع' };
  }

  if (userProfile.role !== 'admin' && userProfile.role !== 'sales') {
    return { success: false, error: 'ليس لديك صلاحية لإضافة كارت بروفا' };
  }

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('id, factory_id')
    .eq('id', parsed.data.order_id)
    .eq('factory_id', userProfile.factory_id)
    .single();

  if (orderError || !order) {
    return { success: false, error: 'الطلب غير موجود أو لا ينتمي لهذا المصنع' };
  }

  const { error: insertError } = await supabase.from('fittings_history').insert({
    order_id: parsed.data.order_id,
    factory_id: userProfile.factory_id,
    stage: parsed.data.stage,
    fitting_date: parsed.data.fitting_date,
    notes: parsed.data.notes,
    image_urls: parsed.data.image_urls,
    created_by: user.id,
  });

  if (insertError) {
    console.error('Error inserting fitting:', insertError);
    return { success: false, error: 'حدث خطأ أثناء حفظ كارت البروفا، حاول مرة أخرى' };
  }

  revalidatePath(`/workspace/orders/${parsed.data.order_id}`);

  return { success: true };
}

export async function deleteFittingAction(
  fittingId: string,
  orderId: string
): Promise<FittingActionResult> {
  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: 'يجب تسجيل الدخول أولاً' };
  }

  const { data: userProfile } = await supabase
    .from('users')
    .select('role, factory_id')
    .eq('id', user.id)
    .single();

  if (!userProfile?.factory_id) {
    return { success: false, error: 'تعذر التحقق من بيانات المصنع' };
  }

  if (userProfile.role !== 'admin' && userProfile.role !== 'sales') {
    return { success: false, error: 'ليس لديك صلاحية لحذف البروفا' };
  }

  const { error: deleteError } = await supabase
    .from('fittings_history')
    .delete()
    .eq('id', fittingId)
    .eq('factory_id', userProfile.factory_id);

  if (deleteError) {
    console.error('Error deleting fitting:', deleteError);
    return { success: false, error: 'حدث خطأ أثناء حذف البروفا' };
  }

  revalidatePath(`/workspace/orders/${orderId}`);
  return { success: true };
}

export async function updateFittingAction(input: {
  fitting_id: string;
  order_id: string;
  stage: 'first' | 'second' | 'final' | 'extra';
  fitting_date: string;
  notes: string;
  image_urls: string[];
}): Promise<FittingActionResult> {
  const parsed = createFittingSchema.safeParse({
    order_id: input.order_id,
    stage: input.stage,
    fitting_date: input.fitting_date,
    notes: input.notes,
    image_urls: input.image_urls,
  });

  if (!parsed.success) {
    const firstError = parsed.error.issues[0]?.message || 'بيانات التعديل غير صالحة';
    return { success: false, error: firstError };
  }

  const supabase = createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: 'يجب تسجيل الدخول أولاً' };
  }

  const { data: userProfile } = await supabase
    .from('users')
    .select('role, factory_id')
    .eq('id', user.id)
    .single();

  if (!userProfile?.factory_id) {
    return { success: false, error: 'تعذر التحقق من بيانات المصنع' };
  }

  if (userProfile.role !== 'admin' && userProfile.role !== 'sales') {
    return { success: false, error: 'ليس لديك صلاحية لتعديل كارت البروفا' };
  }

  const { error: updateError } = await supabase
    .from('fittings_history')
    .update({
      stage: parsed.data.stage,
      fitting_date: parsed.data.fitting_date,
      notes: parsed.data.notes,
      image_urls: parsed.data.image_urls,
    })
    .eq('id', input.fitting_id)
    .eq('factory_id', userProfile.factory_id);

  if (updateError) {
    console.error('Error updating fitting:', updateError);
    return { success: false, error: 'حدث خطأ أثناء تعديل كارت البروفا' };
  }

  revalidatePath(`/workspace/orders/${input.order_id}`);
  return { success: true };
}

export async function updateOrderImagesAction(
  orderId: string,
  imageUrls: string[]
): Promise<FittingActionResult> {
  const supabase = createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: 'يجب تسجيل الدخول أولاً' };
  }

  const { data: userProfile } = await supabase
    .from('users')
    .select('role, factory_id')
    .eq('id', user.id)
    .single();

  if (!userProfile?.factory_id) {
    return { success: false, error: 'تعذر التحقق من بيانات المصنع' };
  }

  if (userProfile.role !== 'admin' && userProfile.role !== 'sales') {
    return { success: false, error: 'ليس لديك صلاحية لتعديل صور الطلب' };
  }

  const { error: updateError } = await supabase
    .from('orders')
    .update({ model_images: imageUrls })
    .eq('id', orderId)
    .eq('factory_id', userProfile.factory_id);

  if (updateError) {
    console.error('Error updating order images:', updateError);
    return { success: false, error: 'حدث خطأ أثناء حفظ الصور' };
  }

  revalidatePath(`/workspace/orders/${orderId}`);
  return { success: true };
}

export async function updateOrderNotesAction(
  orderId: string,
  notes: string
): Promise<FittingActionResult> {
  const supabase = createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: 'يجب تسجيل الدخول أولاً' };
  }

  const { data: userProfile } = await supabase
    .from('users')
    .select('role, factory_id')
    .eq('id', user.id)
    .single();

  if (!userProfile?.factory_id) {
    return { success: false, error: 'تعذر التحقق من بيانات المصنع' };
  }

  if (userProfile.role !== 'admin' && userProfile.role !== 'sales') {
    return { success: false, error: 'ليس لديك صلاحية لتعديل ملاحظات الطلب' };
  }

  const { error: updateError } = await supabase
    .from('orders')
    .update({ notes: notes.trim() || null })
    .eq('id', orderId)
    .eq('factory_id', userProfile.factory_id);

  if (updateError) {
    console.error('Error updating order notes:', updateError);
    return { success: false, error: 'حدث خطأ أثناء حفظ الملاحظات' };
  }

  revalidatePath(`/workspace/orders/${orderId}`);
  return { success: true };
}

export async function updateOrderDatesAction(input: {
  orderId: string;
  firstFittingDate: string | null;
  deliveryDate: string | null;
}): Promise<FittingActionResult> {
  if (
    input.firstFittingDate &&
    input.deliveryDate &&
    input.firstFittingDate > input.deliveryDate
  ) {
    return {
      success: false,
      error: 'لا يمكن أن يكون تاريخ البروفا بعد تاريخ التسليم النهائي',
    };
  }

  const supabase = createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: 'يجب تسجيل الدخول أولاً' };
  }

  const { data: userProfile } = await supabase
    .from('users')
    .select('role, factory_id')
    .eq('id', user.id)
    .single();

  if (!userProfile?.factory_id) {
    return { success: false, error: 'تعذر التحقق من بيانات المصنع' };
  }

  if (userProfile.role !== 'admin' && userProfile.role !== 'sales') {
    return { success: false, error: 'ليس لديك صلاحية لتعديل المواعيد' };
  }

  const { error: updateError } = await supabase
    .from('orders')
    .update({
      first_fitting_date: input.firstFittingDate || null,
      delivery_date: input.deliveryDate || null,
    })
    .eq('id', input.orderId)
    .eq('factory_id', userProfile.factory_id);

  if (updateError) {
    console.error('Error updating order dates:', updateError);
    return { success: false, error: 'حدث خطأ أثناء تحديث المواعيد' };
  }

  revalidatePath(`/workspace/orders/${input.orderId}`);
  revalidatePath('/workspace/calendar');
  revalidatePath('/workspace');
  return { success: true };
}