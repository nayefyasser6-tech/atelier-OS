'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Archive, Trash2, CheckCircle2, AlertTriangle } from 'lucide-react';
import {
  markOrderDeliveredAction,
  deleteOrderAction,
} from '@/app/workspace/orders/[id]/manage-actions';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

interface OrderArchiveDeleteActionsProps {
  orderId: string;
  currentStatus: string;
  userRole: string;
}

const DELETE_STEPS_UI = {
  ar: {
    step1: 'تأكيد الحذف (1 من 2)',
    step2: 'تأكيد نهائي: احذف الطلب الآن',
    lockedNote: 'لا يمكن حذف الطلب أثناء مراحل الإنتاج',
  },
  tr: {
    step1: 'Silmeyi Onayla (1/2)',
    step2: 'Son Onay: Siparişi Kalıcı Sil',
    lockedNote: 'Üretim aşamasındaki sipariş silinemez',
  },
  en: {
    step1: 'Confirm Delete (1/2)',
    step2: 'Final Confirm: Delete Permanently',
    lockedNote: 'Orders cannot be deleted while in production',
  },
};

export default function OrderArchiveDeleteActions({
  orderId,
  currentStatus,
  userRole,
}: OrderArchiveDeleteActionsProps) {
  const { t, lang } = useWorkspaceLang();
  const ad = t.archiveDelete;
  const stepUi = DELETE_STEPS_UI[lang] || DELETE_STEPS_UI.ar;

  const router = useRouter();
  const [deleteStep, setDeleteStep] = useState<0 | 1 | 2>(0);
  const [confirmArchive, setConfirmArchive] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (userRole !== 'admin' && userRole !== 'sales') {
    return null;
  }

  const canArchive = currentStatus === 'ready';
  const isDelivered = currentStatus === 'delivered';
  // الحذف مسموح فقط قبل القص (pending) أو بعد التسليم (delivered)
  const canDelete = currentStatus === 'pending' || currentStatus === 'delivered';

  const handleArchive = () => {
    setErrorMsg(null);
    startTransition(async () => {
      const res = await markOrderDeliveredAction({ orderId });
      if (!res.success) {
        setErrorMsg(res.error || ad.archiveError);
        return;
      }
      setConfirmArchive(false);
      router.refresh();
    });
  };

  const handleDelete = () => {
    setErrorMsg(null);
    startTransition(async () => {
      const res = await deleteOrderAction({ orderId });
      if (!res.success) {
        setErrorMsg(res.error || ad.deleteError);
        return;
      }
      router.push('/workspace');
      router.refresh();
    });
  };

  return (
    <section className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span className="text-sm font-black text-[#1A1B1E]">{ad.title}</span>

        <div className="flex flex-wrap items-center gap-2">
          {isDelivered && (
            <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#84A282]/15 px-3 py-2 text-xs font-bold text-[#84A282]">
              <CheckCircle2 className="w-4 h-4" />
              {ad.deliveredBadge}
            </span>
          )}

          {canArchive && !confirmArchive && (
            <button
              type="button"
              onClick={() => {
                setConfirmArchive(true);
                setDeleteStep(0);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#84A282] px-4 py-2 text-xs font-bold text-white hover:opacity-90 transition"
            >
              <Archive className="w-4 h-4" />
              {ad.archiveBtn}
            </button>
          )}

          {canArchive && confirmArchive && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={isPending}
                onClick={handleArchive}
                className="rounded-xl bg-[#84A282] px-3.5 py-2 text-xs font-bold text-white"
              >
                {isPending ? ad.archiving : ad.confirmArchiveBtn}
              </button>
              <button
                type="button"
                onClick={() => setConfirmArchive(false)}
                className="rounded-xl border border-[#B8CFB3] px-3 py-2 text-xs font-bold text-[#1A1B1E]"
              >
                {t.common.cancel}
              </button>
            </div>
          )}

          {/* زر الحذف النهائي بـ 3 خطوات (فقط قبل القص أو بعد التسليم) */}
          {canDelete ? (
            deleteStep === 0 ? (
              <button
                type="button"
                onClick={() => {
                  setDeleteStep(1);
                  setConfirmArchive(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8CFB3] px-3.5 py-2 text-xs font-bold text-[#1A1B1E]/80 hover:bg-[#F6E2E9] hover:text-[#1A1B1E] transition"
              >
                <Trash2 className="w-4 h-4" />
                {ad.deleteBtn}
              </button>
            ) : deleteStep === 1 ? (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setDeleteStep(2)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F6E2E9] border border-rose-300 px-3.5 py-2 text-xs font-bold text-rose-900"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  {stepUi.step1}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteStep(0)}
                  className="rounded-xl border border-[#B8CFB3] px-3 py-2 text-xs font-bold text-[#1A1B1E]"
                >
                  {t.common.cancel}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={isPending}
                  onClick={handleDelete}
                  className="rounded-xl bg-[#1A1B1E] px-3.5 py-2 text-xs font-bold text-white"
                >
                  {isPending ? ad.deleting : stepUi.step2}
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteStep(0)}
                  className="rounded-xl border border-[#B8CFB3] px-3 py-2 text-xs font-bold text-[#1A1B1E]"
                >
                  {t.common.cancel}
                </button>
              </div>
            )
          ) : (
            <span className="text-xs font-bold text-[#1A1B1E]/50">
              {stepUi.lockedNote}
            </span>
          )}
        </div>
      </div>

      {errorMsg && (
        <p className="rounded-xl bg-[#F6E2E9] px-3 py-2 text-xs font-bold text-[#1A1B1E]">
          {errorMsg}
        </p>
      )}
    </section>
  );
}