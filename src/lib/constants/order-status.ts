export const ORDER_STATUSES = [
  'pending',        // لم يبدأ
  'cutting',        // قيد القص
  'cut_done',       // تم القص
  'sewing',         // قيد الخياطة
  'embellishment',  // قيد التزيين
  'final_qc',       // سون كونترول
  'ready',          // جاهز للتسليم
  'delivered',      // تم التسليم
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface OrderStatusMeta {
  label: string;
  dotColor: string;
  badgeClass: string;
}

export const ORDER_STATUS_META: Record<OrderStatus, OrderStatusMeta> = {
  pending: {
    label: 'لم يبدأ',
    dotColor: 'bg-neutral-400',
    badgeClass: 'bg-[#FEFAF3] text-neutral-700 border-[#B8CFB3]',
  },
  cutting: {
    label: 'قيد القص',
    dotColor: 'bg-amber-500',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  cut_done: {
    label: 'تم القص',
    dotColor: 'bg-[#84A282]',
    badgeClass: 'bg-[#B8CFB3]/30 text-[#2F452E] border-[#84A282]',
  },
  sewing: {
    label: 'قيد الخياطة',
    dotColor: 'bg-sky-500',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
  },
  embellishment: {
    label: 'قيد التزيين',
    dotColor: 'bg-rose-400',
    badgeClass: 'bg-[#F6E2E9] text-rose-900 border-rose-200',
  },
  final_qc: {
    label: 'سون كونترول',
    dotColor: 'bg-violet-500',
    badgeClass: 'bg-violet-50 text-violet-800 border-violet-200',
  },
  ready: {
    label: 'جاهز للتسليم',
    dotColor: 'bg-emerald-600',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  delivered: {
    label: 'تم التسليم',
    dotColor: 'bg-neutral-800',
    badgeClass: 'bg-neutral-100 text-neutral-700 border-neutral-300',
  },
};

export const CUTTER_ALLOWED_STATUSES = [
  'pending',
  'cutting',
  'cut_done',
] as const;

export type CutterOrderStatus = (typeof CUTTER_ALLOWED_STATUSES)[number];

export const PRODUCTION_STATUSES = [
  'cut_done',
  'sewing',
  'embellishment',
  'final_qc',
  'ready',
] as const;

export type ProductionOrderStatus = (typeof PRODUCTION_STATUSES)[number];

export function getOrderStatusMeta(status: string): OrderStatusMeta {
  if (status in ORDER_STATUS_META) {
    return ORDER_STATUS_META[status as OrderStatus];
  }
  return ORDER_STATUS_META.pending;
}