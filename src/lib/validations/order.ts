import { z } from 'zod';

const measurementField = z.string().max(50).optional();

const safeImageUrl = z
  .string()
  .url('رابط الصورة غير صالح')
  .refine((url) => url.startsWith('https://'), {
    message: 'يجب أن يكون رابط الصورة آمناً (https://)',
  });

export const measurementsSchema = z.object({
  // القوام والصدر
  body_type: measurementField,
  chest: measurementField,
  under_chest: measurementField,
  cup_length: measurementField,
  cup_size: measurementField,

  // الخصر والأرداف والطول
  waist: measurementField,
  hips: measurementField,
  waist_set: measurementField,
  waist_to_floor: measurementField,
  shoulder_to_floor: measurementField,

  // الكتف والجزء العلوي
  shoulder_to_bust: measurementField,
  shoulder_to_waist: measurementField,
  shoulder_back: measurementField,
  shoulder_front: measurementField,
  neck_to_shoulder: measurementField,

  // الأكمام
  sleeve_length: measurementField,
  inner_sleeve_length: measurementField,
  bicep: measurementField,
  elbow_width: measurementField,
  wrist_width: measurementField,
});

export const createOrderSchema = z.object({
  customer_name: z.string().trim().min(2, 'اسم الزبونة مطلوب').max(120, 'الاسم طويل جداً'),
  customer_phone: z.string().trim().min(8, 'رقم الهاتف غير صحيح').max(30, 'رقم الهاتف طويل جداً'),
  model_name: z.string().trim().min(1, 'اسم الموديل مطلوب').max(120, 'اسم الموديل طويل جداً'),
  first_fitting_date: z.string().max(30).optional(),
  delivery_date: z.string().min(1, 'تاريخ التسليم المتوقع مطلوب').max(30),
  notes: z.string().max(3000, 'الملاحظات طويلة جداً').optional(),
  measurements: measurementsSchema,
  model_images: z.array(safeImageUrl).max(15, 'الحد الأقصى 15 صورة').default([]),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type MeasurementsInput = z.infer<typeof measurementsSchema>;