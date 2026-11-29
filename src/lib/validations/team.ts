import { z } from 'zod';

export const WORKER_ROLES = [
  { value: 'admin', label: 'مدير / شريك (أدمن)' },
  { value: 'sales', label: 'مبيعات واستقبال' },
  { value: 'cutter', label: 'مُفصّل (قص)' },
  { value: 'tailor', label: 'خياط' },
  { value: 'embellisher', label: 'مزيّن' },
] as const;

export type WorkerRole = (typeof WORKER_ROLES)[number]['value'];

export const createWorkerSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, 'يرجى إدخال اسم العامل (حرفين على الأقل)')
    .max(100, 'الاسم طويل جداً'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('صيغة الإيميل غير صحيحة')
    .max(150),
  password: z
    .string()
    .min(8, 'كلمة المرور يجب أن تكون 8 أحرف أو أرقام على الأقل')
    .max(72, 'كلمة المرور طويلة جداً'),
  role: z.enum(['admin', 'sales', 'cutter', 'tailor', 'embellisher'], {
    message: 'يرجى اختيار دور صحيح للعامل',
  }),
  can_final_qc: z.boolean().optional().default(false),
});

export const toggleQcSchema = z.object({
  userId: z.string().uuid('معرّف الموظف غير صالح'),
  canFinalQc: z.boolean(),
});

export const deleteWorkerSchema = z.object({
  userId: z.string().uuid('معرّف الموظف غير صالح'),
});