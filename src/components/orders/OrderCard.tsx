'use client';

import Link from 'next/link';
import { Calendar, Scissors, User } from 'lucide-react';
import { getOrderStatusMeta } from '@/lib/constants/order-status';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

export interface OrderRecord {
  id: string;
  customer_name: string;
  customer_phone: string;
  model_name: string | null;
  status: string;
  delivery_date: string | null;
  first_fitting_date: string | null;
  model_images: string[] | null;
  notes: string | null;
  sales_by?: string | null;
  created_at: string;
}

interface OrderCardProps {
  order: OrderRecord;
  isReadOnly?: boolean;
}

export default function OrderCard({ order }: OrderCardProps) {
  const { t } = useWorkspaceLang();
  const statusInfo = getOrderStatusMeta(order.status);
  const statusMap = t.statuses as Record<string, string>;
  const translatedStatus = statusMap[order.status] || statusInfo.label;

  return (
    <Link
      href={`/workspace/orders/${order.id}`}
      className="block rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm transition hover:border-[#84A282] hover:bg-[#FEFAF3]/40 hover:shadow-md active:scale-[0.99]"
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-base font-black text-[#1A1B1E] line-clamp-1">
          {order.customer_name}
        </h3>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-black ${statusInfo.badgeClass}`}
        >
          <span className={`h-2 w-2 rounded-full ${statusInfo.dotColor}`} />
          {translatedStatus}
        </span>
      </div>

      <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-1.5 text-sm font-bold text-[#84A282]">
          <Scissors className="h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1">{order.model_name || t.orderCard.noModel}</span>
        </p>

        {order.sales_by && (
          <span className="inline-flex items-center gap-1 rounded-md bg-[#FEFAF3] border border-[#B8CFB3]/70 px-2 py-0.5 text-[11px] font-bold text-[#1A1B1E]/80">
            <User className="h-3 w-3 text-[#84A282]" />
            <span>{t.orderCard.salesBy} {order.sales_by}</span>
          </span>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#B8CFB3]/40 pt-3 text-xs font-bold text-[#1A1B1E]/80">
        {order.first_fitting_date && (
          <div className="flex items-center gap-1 text-gray-600">
            <Calendar className="h-3.5 w-3.5 text-[#84A282]" />
            <span>{t.orderCard.fitting} {order.first_fitting_date}</span>
          </div>
        )}

        <div className="flex items-center gap-1 rounded-md bg-[#F6E2E9] px-2 py-0.5 text-[#1A1B1E]">
          <Calendar className="h-3.5 w-3.5" />
          <span>{t.orderCard.delivery} {order.delivery_date || t.common.unspecified}</span>
        </div>
      </div>
    </Link>
  );
}