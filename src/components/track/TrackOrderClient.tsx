'use client';

import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  Calendar,
  Sparkles,
  Store,
  Globe,
} from 'lucide-react';
import CustomerMessageForm from '@/components/track/CustomerMessageForm';
import {
  getPublicPagesDict,
  type PublicLang,
} from '@/lib/i18n/public-pages';

interface TrackOrderClientProps {
  order: {
    id: string;
    customer_name: string;
    model_name: string | null;
    status: string;
    delivery_date: string | null;
    first_fitting_date: string | null;
    is_fitting_rework?: boolean | null;
  };
  factory: {
    name: string | null;
    logo_url: string | null;
    brand_primary_color: string | null;
    brand_bg_color: string | null;
    brand_bg_image_url: string | null;
  } | null;
}

const STEP_KEYS = [
  'pending',
  'cutting',
  'sewing',
  'embellishment',
  'final_qc',
  'ready',
] as const;

const REWORK_BANNER: Record<PublicLang, { title: string; desc: string }> = {
  ar: {
    title: 'فستانك في مرحلة تعديلات البروفا',
    desc: 'تم الانتهاء من التفصيل الأساسي، ويعمل الفريق حالياً على تنفيذ ملاحظات البروفا بدقة.',
  },
  tr: {
    title: 'Elbiseniz Prova Tadilatı Aşamasında',
    desc: 'Temel kesim tamamlandı, ekibimiz şu anda prova notlarınızı özenle uyguluyor.',
  },
  en: {
    title: 'Your Dress Is in Fitting Adjustments',
    desc: 'Initial tailoring is complete, and our team is now applying your fitting notes.',
  },
};

function getStepIndex(status: string): number {
  switch (status) {
    case 'pending':
      return 0;
    case 'cutting':
    case 'cut_done':
      return 1;
    case 'sewing':
      return 2;
    case 'embellishment':
      return 3;
    case 'final_qc':
      return 4;
    case 'ready':
    case 'delivered':
      return 5;
    default:
      return 0;
  }
}

function formatDateLatin(dateStr: string | null): string | null {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split('-');
  if (!y || !m || !d) return dateStr;
  return `${d}/${m}/${y}`;
}

function detectBrowserLang(): PublicLang {
  if (typeof navigator === 'undefined') return 'ar';
  const raw = (navigator.language || '').toLowerCase();
  if (raw.startsWith('tr')) return 'tr';
  if (raw.startsWith('en')) return 'en';
  if (raw.startsWith('ar')) return 'ar';
  return 'en';
}

export default function TrackOrderClient({
  order,
  factory,
}: TrackOrderClientProps) {
  const [lang, setLang] = useState<PublicLang>('ar');

  useEffect(() => {
    const saved = localStorage.getItem('track_lang');
    if (saved === 'ar' || saved === 'tr' || saved === 'en') {
      setLang(saved);
    } else {
      setLang(detectBrowserLang());
    }
  }, []);

  const handleLangChange = (nextLang: PublicLang) => {
    setLang(nextLang);
    localStorage.setItem('track_lang', nextLang);
  };

  const dict = getPublicPagesDict(lang);
  const tr = dict.track;

  const primaryColor = factory?.brand_primary_color || '#84A282';
  const bgColor = factory?.brand_bg_color || '#FEFAF3';
  const bgImageUrl = factory?.brand_bg_image_url || null;
  const logoUrl = factory?.logo_url || null;

  const currentStepIndex = getStepIndex(order.status);
  const isDelivered = order.status === 'delivered';
  const deliveryDate = formatDateLatin(order.delivery_date);
  const firstFittingDate = formatDateLatin(order.first_fitting_date);

  const currentStepKey = STEP_KEYS[currentStepIndex] || 'pending';

  return (
    <div
      dir={dict.dir}
      className="relative min-h-screen px-4 py-6 text-[#1A1B1E]"
      style={{
        backgroundColor: bgColor,
        backgroundImage: bgImageUrl ? `url(${bgImageUrl})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {bgImageUrl && (
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{ backgroundColor: `${bgColor}CC` }}
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-lg space-y-5">
        {/* شريط اختيار اللغة للزبونة */}
        <div className="flex justify-end">
          <div
            className="inline-flex items-center gap-1.5 rounded-xl border bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-sm"
            style={{ borderColor: `${primaryColor}55` }}
          >
            <Globe className="h-4 w-4" style={{ color: primaryColor }} />
            <select
              value={lang}
              onChange={(e) => handleLangChange(e.target.value as PublicLang)}
              aria-label="Language"
              className="bg-transparent text-xs font-bold text-[#1A1B1E] focus:outline-none cursor-pointer"
            >
              <option value="ar">العربية</option>
              <option value="tr">Türkçe</option>
              <option value="en">English</option>
            </select>
          </div>
        </div>

        {/* بطاقة هوية المشغل */}
        <div
          className="flex items-center justify-between gap-4 rounded-2xl border bg-white/95 p-5 shadow-sm backdrop-blur-sm"
          style={{ borderColor: `${primaryColor}55` }}
        >
          <div className="min-w-0 text-start">
            <h1 className="truncate text-2xl font-black text-[#1A1B1E] sm:text-3xl">
              {factory?.name || tr.factoryFallback}
            </h1>
            <p className="mt-1 text-xs font-bold text-[#1A1B1E]/60 sm:text-sm">
              {tr.liveTrackingSub}
            </p>
          </div>

          {logoUrl ? (
            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border bg-white p-1.5 shadow-sm sm:h-24 sm:w-24"
              style={{ borderColor: `${primaryColor}40` }}
            >
              <img
                src={logoUrl}
                alt={factory?.name || 'Logo'}
                className="h-full w-full object-contain"
              />
            </div>
          ) : (
            <div
              className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: `${primaryColor}20`,
                color: primaryColor,
              }}
            >
              <Store className="h-9 w-9" />
            </div>
          )}
        </div>

        {/* تفاصيل الزبونة والمواعيد */}
        <div
          className="space-y-4 rounded-2xl border bg-white/95 p-5 shadow-sm backdrop-blur-sm"
          style={{ borderColor: `${primaryColor}55` }}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#1A1B1E]/55">
                {tr.customerLabel}
              </p>
              <p className="text-lg font-black text-[#1A1B1E]">
                {order.customer_name}
              </p>
              {order.model_name && (
                <p
                  className="mt-0.5 text-sm font-bold"
                  style={{ color: primaryColor }}
                >
                  {tr.modelPrefix} {order.model_name}
                </p>
              )}
            </div>

            <span
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-black text-[#1A1B1E]"
              style={{ backgroundColor: `${primaryColor}22` }}
            >
              <Sparkles className="h-3.5 w-3.5" style={{ color: primaryColor }} />
              <span>
                {isDelivered ? tr.deliveredBadge : tr.steps[currentStepKey]}
              </span>
            </span>
          </div>

          {(deliveryDate || firstFittingDate) && (
            <div className="grid grid-cols-1 gap-2 border-t border-neutral-200/80 pt-3 sm:grid-cols-2">
              {firstFittingDate && (
                <div className="flex items-center gap-2 rounded-xl bg-neutral-50 px-3 py-2">
                  <Calendar
                    className="h-4 w-4"
                    style={{ color: primaryColor }}
                  />
                  <div>
                    <p className="text-[11px] font-bold text-[#1A1B1E]/55">
                      {tr.firstFittingLabel}
                    </p>
                    <p className="text-sm font-black text-[#1A1B1E]" dir="ltr">
                      {firstFittingDate}
                    </p>
                  </div>
                </div>
              )}

              {deliveryDate && (
                <div className="flex items-center gap-2 rounded-xl bg-neutral-50 px-3 py-2">
                  <Calendar
                    className="h-4 w-4"
                    style={{ color: primaryColor }}
                  />
                  <div>
                    <p className="text-[11px] font-bold text-[#1A1B1E]/55">
                      {tr.deliveryDateLabel}
                    </p>
                    <p className="text-sm font-black text-[#1A1B1E]" dir="ltr">
                      {deliveryDate}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* شريط مراحل العمل */}
        <div
          className="rounded-2xl border bg-white/95 p-5 shadow-sm backdrop-blur-sm"
          style={{ borderColor: `${primaryColor}55` }}
        >
          <h2 className="mb-4 text-base font-black text-[#1A1B1E]">
            {tr.stepsTitle}
          </h2>

          {order.is_fitting_rework && !isDelivered && (
            <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50/90 p-3 text-start">
              <p className="text-xs font-black text-amber-900">
                {REWORK_BANNER[lang].title}
              </p>
              <p className="mt-0.5 text-[11px] font-medium text-amber-800">
                {REWORK_BANNER[lang].desc}
              </p>
            </div>
          )}

          <div className="space-y-3">
            {STEP_KEYS.map((stepKey, index) => {
              const isCompleted =
                isDelivered ||
                index < currentStepIndex ||
                (Boolean(order.is_fitting_rework) && index <= 1);
              const isCurrent = !isDelivered && !isCompleted && index === currentStepIndex;

              return (
                <div key={stepKey} className="flex items-center gap-3">
                  {isCompleted ? (
                    <CheckCircle2
                      className="h-5 w-5 shrink-0"
                      style={{ color: primaryColor }}
                    />
                  ) : isCurrent ? (
                    <div
                      className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 bg-white"
                      style={{ borderColor: primaryColor }}
                    >
                      <div
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: primaryColor }}
                      />
                    </div>
                  ) : (
                    <Circle className="h-5 w-5 shrink-0 text-neutral-300" />
                  )}

                  <span
                    className={`text-sm ${
                      isCurrent
                        ? 'font-black text-[#1A1B1E]'
                        : isCompleted
                        ? 'font-bold'
                        : 'font-semibold text-[#1A1B1E]/40'
                    }`}
                    style={isCompleted ? { color: primaryColor } : undefined}
                  >
                    {tr.steps[stepKey]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* صندوق رسائل الزبونة */}
        <CustomerMessageForm orderId={order.id} lang={lang} />
      </div>
    </div>
  );
}