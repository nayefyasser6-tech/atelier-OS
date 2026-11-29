'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Calendar, UserCheck, ShieldCheck } from 'lucide-react';
import { getOrderStatusMeta } from '@/lib/constants/order-status';
import OrderProgressDots from '@/components/orders/OrderProgressDots';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

export interface EmbellishmentOrder {
  id: string;
  customer_name: string;
  model_name: string | null;
  status: string;
  delivery_date: string | null;
  sewn_by: string | null;
  embellished_by: string | null;
  qc_checked_by: string | null;
  is_fitting_rework: boolean;
}

export default function EmbellishmentBoard({
  activeOrders,
  historyOrders,
  canFinalQc,
}: {
  activeOrders: EmbellishmentOrder[];
  historyOrders: EmbellishmentOrder[];
  canFinalQc: boolean;
}) {
  const { t } = useWorkspaceLang();
  const pb = t.productionBoards;
  const statusMap = t.statuses as Record<string, string>;

  const [tab, setTab] = useState<'active' | 'history'>('active');
  const [searchQuery, setSearchQuery] = useState('');

  const formatDateLatin = (dateStr: string | null): string => {
    if (!dateStr) return t.common.unspecified;
    const parts = dateStr.split('-');
    if (parts.length !== 3) return dateStr;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  };

  const sourceList = tab === 'active' ? activeOrders : historyOrders;

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sourceList;
    return sourceList.filter(
      (o) =>
        o.customer_name.toLowerCase().includes(q) ||
        (o.model_name && o.model_name.toLowerCase().includes(q))
    );
  }, [sourceList, searchQuery]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex w-fit rounded-xl border border-[#B8CFB3] bg-white p-1">
            <button
              type="button"
              onClick={() => setTab('active')}
              className={`rounded-lg px-4 py-1.5 text-xs font-black transition ${
                tab === 'active' ? 'bg-[#84A282] text-white' : 'text-neutral-700 hover:bg-[#FEFAF3]'
              }`}
            >
              {pb.activeTasks(activeOrders.length)}
            </button>
            <button
              type="button"
              onClick={() => setTab('history')}
              className={`rounded-lg px-4 py-1.5 text-xs font-black transition ${
                tab === 'history' ? 'bg-[#84A282] text-white' : 'text-neutral-700 hover:bg-[#FEFAF3]'
              }`}
            >
              {pb.myHistory(historyOrders.length)}
            </button>
          </div>

          {canFinalQc && (
            <span className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-violet-200 bg-violet-50 px-3 py-1.5 text-xs font-black text-violet-800">
              <ShieldCheck className="h-4 w-4" />
              {pb.qcAuthorized}
            </span>
          )}
        </div>

        <div className="relative w-full sm:max-w-sm">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={pb.searchPlaceholder}
            className="w-full rounded-xl border border-[#B8CFB3] bg-white py-2.5 ps-10 pe-4 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-[#84A282] focus:outline-none sm:text-sm"
          />
        </div>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#B8CFB3] bg-white/70 p-8 text-center text-sm font-bold text-neutral-500">
          {tab === 'active' ? pb.noEmbellishmentActive : pb.noHistory}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredOrders.map((order) => {
            const meta = getOrderStatusMeta(order.status);
            const translatedStatus = statusMap[order.status] || meta.label;
            return (
              <Link
                key={order.id}
                href={`/workspace/orders/${order.id}?from=embellishment`}
                className={`block rounded-2xl border p-4 shadow-sm transition hover:border-[#84A282] ${
                  order.is_fitting_rework ? 'border-rose-300 bg-[#F6E2E9]' : 'border-[#B8CFB3] bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <h3 className="truncate text-base font-black text-neutral-900">{order.customer_name}</h3>
                    {order.is_fitting_rework && (
                      <span className="shrink-0 rounded-md bg-rose-200/80 px-2 py-0.5 text-[10px] font-black text-rose-900">
                        {t.common.fittingRework}
                      </span>
                    )}
                  </div>
                  <OrderProgressDots status={order.status} />
                </div>

                {order.model_name && <p className="mt-1 truncate text-xs font-bold text-neutral-600">{order.model_name}</p>}

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-black/5 pt-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-600">
                    <Calendar className="h-3.5 w-3.5 text-[#84A282]" />
                    {formatDateLatin(order.delivery_date)}
                  </span>

                  <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-black ${meta.badgeClass}`}>
                    {translatedStatus}
                  </span>
                </div>

                {(order.sewn_by || order.embellished_by || order.qc_checked_by) && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-bold text-neutral-600">
                    {order.sewn_by && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-sky-200 bg-sky-50 px-2 py-0.5 text-sky-800">
                        <UserCheck className="h-3 w-3" />
                        {pb.sewnByPrefix} {order.sewn_by}
                      </span>
                    )}
                    {order.embellished_by && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-amber-800">
                        <UserCheck className="h-3 w-3" />
                        {pb.embellishedByPrefix} {order.embellished_by}
                      </span>
                    )}
                    {order.qc_checked_by && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-violet-200 bg-violet-50 px-2 py-0.5 text-violet-800">
                        <UserCheck className="h-3 w-3" />
                        {pb.qcByPrefix} {order.qc_checked_by}
                      </span>
                    )}
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}