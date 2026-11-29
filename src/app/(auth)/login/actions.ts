"use server";

import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

type LoginState = {
  error?: string;
} | null;

export async function loginAction(_prevState: LoginState, formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { error: "يرجى إدخال البريد الإلكتروني وكلمة المرور" };
  }

  const supabase = createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: "البريد الإلكتروني أو كلمة المرور غير صحيحة." };
  }

  // التوجيه إلى مساحة العمل بعد نجاح تسجيل الدخول
  redirect("/workspace");
}