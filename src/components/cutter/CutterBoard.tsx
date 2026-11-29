'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Scissors, CheckCircle2, Calendar, ArrowUpLeft, RotateCcw, Loader2, Lock, Search, X,
} from 'lucide-react';
import { getOrderStatusMeta } from '@/lib/constants/order-status';
import { updateCutterStatusAction } from '@/app/workspace/cutter/actions';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

export interface CutterOrderItem {
  id: string;
  customer_name: string;
  model_name: string | null;
  status: string;
  delivery_date: string | null;
  first_fitting_date: string | null;
  created_at: string;
}

interface CutterBoardProps {
  initialOrders: CutterOrderItem[];
}

type CutterColumnStatus = 'cutting' | 'cut_done';

function formatLatinDate(dateStr: string | null): string | null {
  if (!dateStr) return null;
  const parts = dateStr.split('T')[0].split('-');
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export default function CutterBoard({ initialOrders }: CutterBoardProps) {
  const { t } = useWorkspaceLang();
  const pb = t.productionBoards;
  const statusMap = t.statuses as Record<string, string>;

  const [orders, setOrders] = useState<CutterOrderItem[]>(initialOrders);
  const [activeTab, setActiveTab] = useState<CutterColumnStatus>('cutting');
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [logSearch, setLogSearch] = useState<string>('');

  const columns: { status: CutterColumnStatus; title: string; emptyText: string }[] = [
    { status: 'cutting', title: pb.cutterCuttingTitle, emptyText: pb.cutterCuttingEmpty },
    { status: 'cut_done', title: pb.cutterDoneTitle, emptyText: pb.cutterDoneEmpty },
  ];

  async function handleStatusChange(orderId: string, nextStatus: 'pending' | 'cutting' | 'cut_done') {
    setErrorMessage(null);
    setUpdatingId(orderId);

    const result = await updateCutterStatusAction({ orderId, status: nextStatus });

    if (!result.success) {
      setErrorMessage(result.error ?? pb.cutterUpdateError);
      setUpdatingId(null);
      return;
    }

    if (nextStatus === 'pending') {
      setOrders((prev) => prev.filter((order) => order.id !== orderId));
    } else {
      setOrders((prev) => prev.map((order) => (order.id === orderId ? { ...order, status: nextStatus } : order)));
    }

    setConfirmingId(null);
    setUpdatingId(null);
  }

  function renderOrderCard(order: CutterOrderItem) {
    const meta = getOrderStatusMeta(order.status);
    const translatedStatus = statusMap[order.status] || meta.label;
    const isUpdating = updatingId === order.id;
    const isConfirming = confirmingId === order.id;
    const deliveryDate = formatLatinDate(order.delivery_date);
    const fittingDate = formatLatinDate(order.first_fitting_date);

    return (
      <div
        key={order.id}
        className="rounded-xl border border-[#B8CFB3] bg-white p-4 shadow-sm transition-colors hover:border-[#84A282]"
      >
        <div className="flex items-start justify-between gap-2">
          <Link href={`/workspace/orders/${order.id}`} className="group min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="truncate text-base font-black text-neutral-900 transition-colors group-hover:text-[#84A282]">
                {order.customer_name}
              </h3>
              <ArrowUpLeft className="h-4 w-4 shrink-0 text-neutral-400 transition-colors group-hover:text-[#84A282]" />
            </div>
            {order.model_name && <p className="mt-0.5 truncate text-sm font-medium text-neutral-600">{order.model_name}</p>}
          </Link>

          <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${meta.badgeClass}`}>
            <span className={`h-2 w-2 rounded-full ${meta.dotColor}`} />
            {translatedStatus}
          </span>
        </div>

        {(deliveryDate || fittingDate) && (
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[#FEFAF3] pt-2.5 text-xs font-medium text-neutral-600">
            {deliveryDate && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-[#84A282]" />
                <span>{t.orderCard.delivery}</span>
                <span dir="ltr" className="font-bold text-neutral-800">{deliveryDate}</span>
              </span>
            )}
            {fittingDate && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-rose-400" />
                <span>{t.orderCard.fitting}</span>
                <span dir="ltr" className="font-bold text-neutral-800">{fittingDate}</span>
              </span>
            )}
          </div>
        )}

        {order.status === 'cutting' && (
          <div className="mt-3.5">
            {isConfirming ? (
              <div className="space-y-2 rounded-xl border border-[#84A282] bg-[#FEFAF3] p-2.5">
                <p className="text-center text-xs font-black text-neutral-800">{pb.cutterConfirmPrompt}</p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={() => handleStatusChange(order.id, 'cut_done')}
                    className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#84A282] px-3 py-2 text-xs font-black text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                  >
                    {isUpdating ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                    <span>{pb.cutterConfirmYes}</span>
                  </button>
                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={() => setConfirmingId(null)}
                    className="rounded-lg border border-[#B8CFB3] bg-white px-3 py-2 text-xs font-bold text-neutral-700 transition-colors hover:bg-[#F6E2E9] disabled:opacity-50"
                  >
                    {t.common.cancel}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() => setConfirmingId(order.id)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#84A282] px-3 py-2 text-sm font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{pb.cutterDoneBtn}</span>
                </button>
                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() => handleStatusChange(order.id, 'pending')}
                  title={pb.cutterReturnTitle}
                  className="inline-flex items-center justify-center rounded-lg border border-[#B8CFB3] bg-[#FEFAF3] p-2 text-neutral-700 transition-colors hover:bg-[#F6E2E9] disabled:opacity-50"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {order.status === 'cut_done' && (
          <div className="mt-3.5 flex items-center justify-center gap-1.5 rounded-lg border border-[#B8CFB3]/60 bg-[#FEFAF3] px-3 py-2 text-xs font-bold text-neutral-600">
            <Lock className="h-3.5 w-3.5 text-[#84A282]" />
            <span>{pb.cutterSentToLog}</span>
          </div>
        )}
      </div>
    );
  }

  const normalizedQuery = logSearch.trim().toLowerCase();

  return (
    <div className="space-y-4">
      {errorMessage && (
        <div className="rounded-xl border border-rose-200 bg-[#F6E2E9] px-4 py-3 text-sm font-bold text-rose-900">
          {errorMessage}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#B8CFB3] bg-white p-1.5 lg:hidden">
        {columns.map((col) => {
          const count = orders.filter((o) => o.status === col.status).length;
          const isActive = activeTab === col.status;
          return (
            <button
              key={col.status}
              type="button"
              onClick={() => setActiveTab(col.status)}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-bold transition-colors sm:text-sm ${
                isActive ? 'bg-[#84A282] text-white' : 'text-neutral-700 hover:bg-[#FEFAF3]'
              }`}
            >
              <span className="truncate">{col.title}</span>
              <span className={`rounded-full px-1.5 py-0.5 text-xs ${isActive ? 'bg-white/20 text-white' : 'bg-[#FEFAF3] text-neutral-700'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {columns.map((col) => {
          const rawColumnOrders = orders.filter((o) => o.status === col.status);
          const columnOrders =
            col.status === 'cut_done' && normalizedQuery
              ? rawColumnOrders.filter(
                  (o) =>
                    o.customer_name.toLowerCase().includes(normalizedQuery) ||
                    (o.model_name ?? '').toLowerCase().includes(normalizedQuery)
                )
              : rawColumnOrders;

          const isVisibleOnMobile = activeTab === col.status;

          return (
            <section
              key={col.status}
              className={`${isVisibleOnMobile ? 'block' : 'hidden'} rounded-2xl border border-[#B8CFB3] bg-[#FEFAF3]/60 p-3.5 lg:block`}
            >
              <div className="mb-3 flex items-center justify-between border-b border-[#B8CFB3]/60 pb-2.5">
                <div className="flex items-center gap-2">
                  {col.status === 'cutting' ? (
                    <Scissors className="h-4 w-4 text-amber-700" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-[#84A282]" />
                  )}
                  <h2 className="text-base font-black text-neutral-900">{col.title}</h2>
                </div>
                <span className="rounded-full border border-[#B8CFB3] bg-white px-2.5 py-0.5 text-xs font-bold text-neutral-700">
                  {columnOrders.length}
                </span>
              </div>

              {col.status === 'cut_done' && (
                <div className="relative mb-3">
                  <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <input
                    type="text"
                    value={logSearch}
                    onChange={(e) => setLogSearch(e.target.value)}
                    placeholder={pb.cutterLogSearchPlaceholder}
                    className="w-full rounded-xl border border-[#B8CFB3] bg-white py-2 pe-9 ps-9 text-base font-medium text-neutral-900 placeholder:text-neutral-400 focus:border-[#84A282] focus:outline-none sm:text-sm"
                  />
                  {logSearch && (
                    <button
                      type="button"
                      onClick={() => setLogSearch('')}
                      aria-label="Clear"
                      className="absolute end-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-neutral-400 hover:bg-[#FEFAF3] hover:text-neutral-700"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              )}

              {columnOrders.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#B8CFB3] bg-white/60 px-4 py-8 text-center text-sm font-medium text-neutral-500">
                  {col.status === 'cut_done' && normalizedQuery ? pb.cutterNoLogMatches : col.emptyText}
                </div>
              ) : (
                <div className="space-y-3">{columnOrders.map((order) => renderOrderCard(order))}</div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}