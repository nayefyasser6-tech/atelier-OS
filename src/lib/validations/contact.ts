import { z } from 'zod';

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'يرجى إدخال الاسم الكامل (حرفان على الأقل).')
    .max(100, 'الاسم طويل جداً.'),
  factoryName: z
    .string()
    .trim()
    .max(120, 'اسم المصنع طويل جداً.')
    .optional()
    .or(z.literal('')),
  email: z
    .string()
    .trim()
    .email('يرجى إدخال بريد إلكتروني صحيح.'),
  phone: z
    .string()
    .trim()
    .min(7, 'يرجى إدخال رقم هاتف / واتساب صحيح مع رمز الدولة.')
    .max(25, 'رقم الهاتف غير صالح.'),
  message: z
    .string()
    .trim()
    .min(10, 'يرجى كتابة تفاصيل رسالتك أو مشكلتك (10 أحرف على الأقل).')
    .max(2000, 'الرسالة طويلة جداً.'),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;