'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Calendar, Check, Pencil, X } from 'lucide-react';
import { updateOrderDatesAction } from '@/app/workspace/orders/[id]/actions';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

interface OrderDatesEditorProps {
  orderId: string;
  firstFittingDate: string | null;
  deliveryDate: string | null;
}

const DATES_UI = {
  ar: {
    title: 'تعديل مواعيد الطلب',
    editBtn: 'تعديل المواعيد',
    fittingLabel: 'تاريخ البروفا الأولى',
    deliveryLabel: 'تاريخ التسليم النهائي',
    save: 'حفظ المواعيد',
    saving: 'جاري الحفظ...',
    saved: 'تم تحديث المواعيد بنجاح',
  },
  tr: {
    title: 'Sipariş Tarihlerini Düzenle',
    editBtn: 'Tarihleri Düzenle',
    fittingLabel: 'İlk Prova Tarihi',
    deliveryLabel: 'Teslimat Tarihi',
    save: 'Tarihleri Kaydet',
    saving: 'Kaydediliyor...',
    saved: 'Tarihler güncellendi',
  },
  en: {
    title: 'Edit Order Dates',
    editBtn: 'Edit Dates',
    fittingLabel: 'First Fitting Date',
    deliveryLabel: 'Final Delivery Date',
    save: 'Save Dates',
    saving: 'Saving...',
    saved: 'Dates updated successfully',
  },
};

export default function OrderDatesEditor({
  orderId,
  firstFittingDate,
  deliveryDate,
}: OrderDatesEditorProps) {
  const { t, lang } = useWorkspaceLang();
  const ui = DATES_UI[lang] || DATES_UI.ar;
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [fitting, setFitting] = useState(firstFittingDate?.split('T')[0] || '');
  const [delivery, setDelivery] = useState(deliveryDate?.split('T')[0] || '');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    startTransition(async () => {
      const res = await updateOrderDatesAction({
        orderId,
        firstFittingDate: fitting || null,
        deliveryDate: delivery || null,
      });

      if (!res.success) {
        setErrorMsg(res.error);
        return;
      }

      setSuccessMsg(ui.saved);
      setIsOpen(false);
      router.refresh();
    });
  };

  return (
    <section className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm space-y-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-[#84A282]" />
          <span className="text-sm font-black text-[#1A1B1E]">{ui.title}</span>
        </div>

        <button
          type="button"
          onClick={() => {
            setIsOpen((prev) => !prev);
            setErrorMsg(null);
            setSuccessMsg(null);
          }}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3 py-1.5 text-xs font-bold text-[#1A1B1E] hover:border-[#84A282] transition"
        >
          {isOpen ? <X className="h-3.5 w-3.5" /> : <Pencil className="h-3.5 w-3.5 text-[#84A282]" />}
          <span>{isOpen ? t.common.cancel : ui.editBtn}</span>
        </button>
      </div>

      {successMsg && (
        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#84A282]">
          <Check className="h-3.5 w-3.5" />
          {successMsg}
        </p>
      )}

      {errorMsg && (
        <p className="rounded-xl bg-[#F6E2E9] px-3 py-2 text-xs font-bold text-[#1A1B1E]">
          {errorMsg}
        </p>
      )}

      {isOpen && (
        <form onSubmit={handleSave} className="space-y-3 pt-1">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-[#1A1B1E]">
                {ui.fittingLabel}
              </label>
              <input
                type="date"
                value={fitting}
                onChange={(e) => setFitting(e.target.value)}
                className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3 py-2 text-sm font-bold text-[#1A1B1E] focus:outline-none focus:ring-2 focus:ring-[#84A282]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-bold text-[#1A1B1E]">
                {ui.deliveryLabel}
              </label>
              <input
                type="date"
                value={delivery}
                onChange={(e) => setDelivery(e.target.value)}
                className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3 py-2 text-sm font-bold text-[#1A1B1E] focus:outline-none focus:ring-2 focus:ring-[#84A282]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="rounded-xl bg-[#84A282] px-5 py-2 text-xs font-black text-white hover:opacity-90 disabled:opacity-50 transition"
          >
            {isPending ? ui.saving : ui.save}
          </button>
        </form>
      )}
    </section>
  );
}