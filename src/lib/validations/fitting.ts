import { z } from 'zod';

export const FITTING_STAGES = ['first', 'second', 'final', 'extra'] as const;

export type FittingStage = (typeof FITTING_STAGES)[number];

export const FITTING_STAGE_LABELS: Record<FittingStage, string> = {
  first: 'البروفا الأولى',
  second: 'البروفا الثانية',
  final: 'البروفا الأخيرة (قبل التسليم)',
  extra: 'بروفا إضافية',
};

const safeImageUrl = z
  .string()
  .url('رابط الصورة غير صالح')
  .refine((url) => url.startsWith('https://'), {
    message: 'يجب أن يكون رابط الصورة آمناً (https://)',
  });

export const createFittingSchema = z.object({
  order_id: z.string().uuid('معرّف الطلب غير صالح'),
  stage: z.enum(FITTING_STAGES, {
    message: 'يرجى اختيار مرحلة البروفا بشكل صحيح',
  }),
  fitting_date: z.string().min(1, 'يرجى تحديد تاريخ البروفا').max(30),
  notes: z
    .string()
    .trim()
    .min(2, 'يرجى كتابة ملاحظات التعديل المطلوبة (حرفان على الأقل)')
    .max(2000, 'الملاحظات طويلة جداً'),
  image_urls: z.array(safeImageUrl).max(15, 'الحد الأقصى 15 صورة').default([]),
});

export type CreateFittingInput = z.infer<typeof createFittingSchema>;