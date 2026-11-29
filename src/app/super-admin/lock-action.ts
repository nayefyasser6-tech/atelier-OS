'use server';

import crypto from 'crypto';
import { createClient } from '@/utils/supabase/server';

export async function verifySuperAdminPasswordAction(password: string) {
  const superAdminEmail = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
  const expectedPassword = process.env.SUPER_ADMIN_PASSWORD;

  if (!superAdminEmail || !expectedPassword) {
    return { success: false, error: 'إعدادات الحماية غير مكتملة على السيرفر.' };
  }

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (
    !user ||
    user.email?.trim().toLowerCase() !== superAdminEmail ||
    !user.email_confirmed_at
  ) {
    return { success: false, error: 'غير مصرح لك بالوصول.' };
  }

  const inputBuf = Buffer.from(password);
  const expectedBuf = Buffer.from(expectedPassword);

  if (
    inputBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(inputBuf, expectedBuf)
  ) {
    return { success: false, error: 'كلمة المرور غير صحيحة.' };
  }

  return { success: true };
}