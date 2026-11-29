'use server';

import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { createClient } from '@/utils/supabase/server';

const brandingSchema = z.object({
  name: z.string().trim().min(2, 'يرجى إدخال اسم المصنع (حرفين على الأقل)'),
  logo_url: z.string().nullable().optional(),
  brand_primary_color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'صيغة اللون الأساسي غير صحيحة')
    .default('#84A282'),
  brand_bg_color: z
    .string()
    .regex(/^#[0-9A-Fa-f]{6}$/, 'صيغة لون الخلفية غير صحيحة')
    .default('#FEFAF3'),
  brand_bg_image_url: z.string().nullable().optional(),
});

export async function updateFactoryBrandingAction(input: {
  name: string;
  logo_url?: string | null;
  brand_primary_color: string;
  brand_bg_color: string;
  brand_bg_image_url?: string | null;
}) {
  const supabase = createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    return { success: false, error: 'يرجى تسجيل الدخول أولاً.' };
  }

  const { data: profile, error: profileError } = await supabase
    .from('users')
    .select('role, factory_id')
    .eq('id', user.id)
    .single();

  if (profileError || !profile || profile.role !== 'admin') {
    return {
      success: false,
      error: 'تعديل هوية المصنع محصور بصاحب المصنع (الأدمن) فقط.',
    };
  }

  const parsed = brandingSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message || 'بيانات غير صالحة.',
    };
  }

  const adminSupabase = createSupabaseAdmin(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );

  const { error: updateError } = await adminSupabase
    .from('factories')
    .update({
      name: parsed.data.name,
      logo_url: parsed.data.logo_url || null,
      brand_primary_color: parsed.data.brand_primary_color,
      brand_bg_color: parsed.data.brand_bg_color,
      brand_bg_image_url: parsed.data.brand_bg_image_url || null,
    })
    .eq('id', profile.factory_id);

  if (updateError) {
    return {
      success: false,
      error: 'تعذر حفظ إعدادات الهوية. يرجى المحاولة مرة أخرى.',
    };
  }

  revalidatePath('/workspace', 'layout');
  revalidatePath('/workspace/admin');

  return { success: true };
}