'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient } from '@/utils/supabase/server';

const folderNameSchema = z.object({
  folder_name: z.string().trim().min(1, 'اسم المجلد مطلوب').max(80),
});

const renameFolderSchema = z.object({
  old_name: z.string().trim().min(1),
  new_name: z.string().trim().min(1, 'الاسم الجديد مطلوب').max(80),
});

const addImagesSchema = z.object({
  folder_name: z.string().trim().min(1, 'اسم المجلد مطلوب').max(80),
  file_urls: z.array(z.string().url()).min(1, 'يرجى اختيار صورة واحدة على الأقل'),
});

const deleteImageSchema = z.object({
  id: z.string().uuid('معرف الصورة غير صالح'),
});

async function getAuthorizedProfile() {
  const supabase = await createClient();
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { error: 'يرجى تسجيل الدخول أولاً' as const };
  }

  const { data: profile, error: profileError } = await supabase
    .from('users')
    .select('factory_id, role')
    .eq('id', user.id)
    .single();

  if (profileError || !profile) {
    return { error: 'تعذر التحقق من صلاحيات الحساب' as const };
  }

  if (profile.role !== 'admin' && profile.role !== 'sales') {
    return { error: 'عذراً، هذه الصلاحية محصورة بالأدمن والمبيعات فقط' as const };
  }

  return { supabase, user, profile };
}

export async function createFolderAction(input: { folder_name: string }) {
  const parsed = folderNameSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'اسم المجلد غير صالح' };
  }

  const auth = await getAuthorizedProfile();
  if ('error' in auth) return { error: auth.error };

  // التحقق من عدم وجود مجلد بنفس الاسم مسبقاً
  const { data: existing } = await auth.supabase
    .from('model_library')
    .select('id')
    .eq('factory_id', auth.profile.factory_id)
    .eq('folder_name', parsed.data.folder_name)
    .limit(1);

  if (existing && existing.length > 0) {
    return { error: 'يوجد مجلد بهذا الاسم مسبقاً' };
  }

  // حفظ سجل المجلد الفارغ (file_url فارغ لتمييزه كغلاف مجلد)
  const { error: insertError } = await auth.supabase
    .from('model_library')
    .insert({
      factory_id: auth.profile.factory_id,
      folder_name: parsed.data.folder_name,
      title: null,
      file_url: '',
      uploaded_by: auth.user.id,
    });

  if (insertError) {
    return { error: 'حدث خطأ أثناء إنشاء المجلد' };
  }

  revalidatePath('/workspace/models');
  return { success: true };
}

export async function renameFolderAction(input: {
  old_name: string;
  new_name: string;
}) {
  const parsed = renameFolderSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'الاسم الجديد غير صالح' };
  }

  if (parsed.data.old_name === parsed.data.new_name) {
    return { success: true };
  }

  const auth = await getAuthorizedProfile();
  if ('error' in auth) return { error: auth.error };

  const { data: existing } = await auth.supabase
    .from('model_library')
    .select('id')
    .eq('factory_id', auth.profile.factory_id)
    .eq('folder_name', parsed.data.new_name)
    .limit(1);

  if (existing && existing.length > 0) {
    return { error: 'يوجد مجلد آخر بهذا الاسم مسبقاً' };
  }

  const { error } = await auth.supabase
    .from('model_library')
    .update({ folder_name: parsed.data.new_name })
    .eq('factory_id', auth.profile.factory_id)
    .eq('folder_name', parsed.data.old_name);

  if (error) {
    return { error: 'حدث خطأ أثناء تعديل اسم المجلد' };
  }

  revalidatePath('/workspace/models');
  return { success: true };
}

export async function addFolderImagesAction(input: {
  folder_name: string;
  file_urls: string[];
}) {
  const parsed = addImagesSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message || 'بيانات غير صالحة' };
  }

  const auth = await getAuthorizedProfile();
  if ('error' in auth) return { error: auth.error };

  const rows = parsed.data.file_urls.map((url) => ({
    factory_id: auth.profile.factory_id,
    folder_name: parsed.data.folder_name,
    title: null,
    file_url: url,
    uploaded_by: auth.user.id,
  }));

  const { error: insertError } = await auth.supabase
    .from('model_library')
    .insert(rows);

  if (insertError) {
    return { error: 'حدث خطأ أثناء حفظ الصور في قاعدة البيانات' };
  }

  revalidatePath('/workspace/models');
  return { success: true };
}

export async function deleteModelImageAction(input: { id: string }) {
  const parsed = deleteImageSchema.safeParse(input);
  if (!parsed.success) {
    return { error: 'معرف الصورة غير صالح' };
  }

  const auth = await getAuthorizedProfile();
  if ('error' in auth) return { error: auth.error };

  const { error } = await auth.supabase
    .from('model_library')
    .delete()
    .eq('id', parsed.data.id)
    .eq('factory_id', auth.profile.factory_id);

  if (error) {
    return { error: 'حدث خطأ أثناء حذف الصورة' };
  }

  revalidatePath('/workspace/models');
  return { success: true };
}

export async function deleteFolderAction(input: { folder_name: string }) {
  const parsed = folderNameSchema.safeParse(input);
  if (!parsed.success) {
    return { error: 'اسم المجلد غير صالح' };
  }

  const auth = await getAuthorizedProfile();
  if ('error' in auth) return { error: auth.error };

  const { error } = await auth.supabase
    .from('model_library')
    .delete()
    .eq('folder_name', parsed.data.folder_name)
    .eq('factory_id', auth.profile.factory_id);

  if (error) {
    return { error: 'حدث خطأ أثناء حذف المجلد' };
  }

  revalidatePath('/workspace/models');
  return { success: true };
}