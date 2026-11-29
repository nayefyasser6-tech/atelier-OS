'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/utils/supabase/server';
import { createOrderSchema, type CreateOrderInput } from '@/lib/validations/order';

export async function createOrderAction(data: CreateOrderInput) {
  // 1. التحقق الصارم من المدخلات عبر Zod
  const parsed = createOrderSchema.safeParse(data);
  if (!parsed.success) {
    return {
      error: parsed.error.issues[0]?.message || 'بيانات الطلب غير مكتملة أو غير صحيحة',
    };
  }

  const supabase = await createClient();

  // 2. التحقق من هوية المستخدم المسجل
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) {
    return { error: 'يرجى تسجيل الدخول أولاً' };
  }

  // 3. جلب المصنع والصلاحية والاسم من جدول users
  const { data: userProfile, error: profileError } = await supabase
    .from('users')
    .select('factory_id, role, full_name')
    .eq('id', user.id)
    .single();

  if (profileError || !userProfile) {
    return { error: 'تعذر التحقق من بيانات الحساب' };
  }

  // 4. فحص الصلاحية (الأدمن أو المبيعات فقط)
  if (!['admin', 'sales'].includes(userProfile.role)) {
    return { error: 'ليس لديك صلاحية لإضافة طلبات جديدة' };
  }

  // 5. إدراج الطلب في قاعدة البيانات مختوماً بـ factory_id و sales_by
  const { data: newOrder, error: insertError } = await supabase
    .from('orders')
    .insert({
      factory_id: userProfile.factory_id,
      created_by: user.id,
      sales_by: userProfile.full_name || null,
      customer_name: parsed.data.customer_name,
      customer_phone: parsed.data.customer_phone,
      delivery_date: parsed.data.delivery_date,
      notes: parsed.data.notes || null,
      measurements: parsed.data.measurements,
      model_images: parsed.data.model_images,
      status: 'pending',
      model_name: parsed.data.model_name,
      first_fitting_date: parsed.data.first_fitting_date || null,
    })
    .select()
    .single();

  if (insertError) {
    console.error('Insert order error:', insertError);
    return { error: 'حدث خطأ أثناء حفظ الطلب، حاول مرة أخرى' };
  }

  // 6. تحديث الصفحة لإظهار الكرت الجديد فوراً
  revalidatePath('/workspace');

  return { success: true, order: newOrder };
}