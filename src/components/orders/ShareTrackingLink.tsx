'use client';

import { useState } from 'react';
import { Copy, Check, Share2, ExternalLink } from 'lucide-react';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

interface ShareTrackingLinkProps {
  orderId: string;
  customerName: string;
  customerPhone?: string | null;
}

export default function ShareTrackingLink({
  orderId,
  customerName,
  customerPhone,
}: ShareTrackingLinkProps) {
  const { t } = useWorkspaceLang();
  const [copied, setCopied] = useState(false);

  const getTrackUrl = () => {
    if (typeof window === 'undefined') return `/track/${orderId}`;
    return `${window.location.origin}/track/${orderId}`;
  };

  const handleCopy = async () => {
    const url = getTrackUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // تجاهل في حال عدم دعم المتصفح
    }
  };

  const handleWhatsAppShare = () => {
    const url = getTrackUrl();
    const text = t.shareTracking.whatsappMessage(customerName, url);
    const cleanPhone = (customerPhone || '').replace(/[^\d]/g, '');
    const waUrl = cleanPhone
      ? `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`
      : `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-[#B8CFB3] bg-white p-3 sm:flex-row sm:items-center">
      <button
        type="button"
        onClick={handleWhatsAppShare}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#84A282] px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90 sm:w-auto sm:flex-1"
      >
        <Share2 className="h-4 w-4 shrink-0" />
        <span>{t.shareTracking.whatsappBtn}</span>
      </button>

      <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3.5 py-2.5 text-sm font-bold text-[#1A1B1E] transition hover:bg-[#F6E2E9]/50"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[#84A282]" />
              <span>{t.shareTracking.copied}</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>{t.shareTracking.copyLink}</span>
            </>
          )}
        </button>

        <a
          href={`/track/${orderId}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-white px-3.5 py-2.5 text-sm font-bold text-[#1A1B1E]/75 transition hover:bg-[#FEFAF3]"
          title={t.shareTracking.previewTitle}
        >
          <ExternalLink className="h-4 w-4" />
          <span>{t.shareTracking.preview}</span>
        </a>
      </div>
    </div>
  );
}