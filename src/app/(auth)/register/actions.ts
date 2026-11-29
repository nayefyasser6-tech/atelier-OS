"use server";

import { createClient } from "@/utils/supabase/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { RegisterFactorySchema } from "@/lib/validations/auth";
import { redirect } from "next/navigation";

export type ActionState = {
  error?: string;
  fieldErrors?: Record<string, string[]>;
};

export async function registerFactoryAction(
  prevState: ActionState,
  formData: FormData
): Promise<ActionState> {
  // 1. جمع البيانات والتحقق منها عبر Zod
  const rawData = {
    factoryName: formData.get("factoryName"),
    ownerName: formData.get("ownerName"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    password: formData.get("password"),
  };

  const validated = RegisterFactorySchema.safeParse(rawData);

  if (!validated.success) {
    return {
      fieldErrors: validated.error.flatten().fieldErrors,
    };
  }

  const { factoryName, ownerName, phone, email, password } = validated.data;
  const supabase = createClient();

  // 2. إنشاء حساب المصادقة لصاحب المصنع
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: ownerName,
        role: "admin",
      },
    },
  });

  if (authError || !authData.user) {
    return {
      error: authError?.message || "حدث خطأ أثناء إنشاء الحساب. يرجى المحاولة مرة أخرى.",
    };
  }

  // 3. تهيئة عميل الإدارة لإنشاء Workspace المصنع وربط المالك بدون تعارض RLS الأولي
  const supabaseAdmin = createAdminClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  // حساب وقت انتهاء التجربة المجانية (48 ساعة من الآن)
  const trialEndsAt = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();

  // 4. إنشاء سجل المصنع (Workspace)
  const { data: factoryData, error: factoryError } = await supabaseAdmin
    .from("factories")
    .insert({
      name: factoryName,
      phone: phone,
      subscription_status: "trial",
      trial_ends_at: trialEndsAt,
    })
    .select("id")
    .single();

  if (factoryError || !factoryData) {
    return {
      error: "تم إنشاء الحساب ولكن تعذر تهيئة مساحة عمل المصنع: " + factoryError?.message,
    };
  }

  // 5. إدراج صاحب المصنع في جدول المستخدمين بصلاحية (admin)
  const { error: userRecordError } = await supabaseAdmin.from("users").insert({
    id: authData.user.id,
    factory_id: factoryData.id,
    full_name: ownerName,
    role: "admin",
  });

  if (userRecordError) {
    return {
      error: "حدث خطأ أثناء ربط صلاحيات المدير بالمصنع: " + userRecordError.message,
    };
  }

  // 6. توجيه صاحب المصنع مباشرة إلى مساحة العمل الخاصة به
  redirect("/workspace");
}