import { z } from 'zod';

const safeImageUrl = z
  .string()
  .url('رابط الصورة غير صالح')
  .refine((url) => url.startsWith('https://'), {
    message: 'يجب أن يكون رابط الصورة آمناً (https://)',
  });

export const createModelSchema = z.object({
  folder_name: z
    .string()
    .trim()
    .min(1, 'اسم المجلد مطلوب')
    .max(60, 'اسم المجلد طويل جداً'),
  title: z
    .string()
    .trim()
    .max(100, 'اسم الموديل طويل جداً')
    .optional()
    .or(z.literal('')),
  file_url: safeImageUrl,
});

export const deleteModelSchema = z.object({
  id: z.string().uuid('معرف الموديل غير صالح'),
});

export type CreateModelInput = z.infer<typeof createModelSchema>;
export type DeleteModelInput = z.infer<typeof deleteModelSchema>;