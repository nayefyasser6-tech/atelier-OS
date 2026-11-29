import { z } from "zod";

export const RegisterFactorySchema = z.object({
  factoryName: z
    .string()
    .min(3, { message: "اسم المشغل يجب أن يتكون من 3 أحرف على الأقل" })
    .max(50, { message: "اسم المشغل طويل جداً" }),
  ownerName: z
    .string()
    .min(3, { message: "الاسم الكامل مطلوب (3 أحرف على الأقل)" }),
  phone: z
    .string()
    .min(10, { message: "يرجى إدخال رقم هاتف صحيح للتواصل" }),
  email: z
    .string()
    .email({ message: "يرجى إدخال بريد إلكتروني صحيح" }),
  password: z
    .string()
    .min(8, { message: "كلمة المرور يجب أن لا تقل عن 8 أحرف" }),
});

export type RegisterFactoryInput = z.infer<typeof RegisterFactorySchema>;