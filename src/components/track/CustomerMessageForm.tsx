'use client';

import { useState } from 'react';
import { Send, CheckCircle2, Loader2, MessageSquare } from 'lucide-react';
import { sendCustomerMessageAction } from '@/app/track/[id]/actions';

type TrackLang = 'ar' | 'tr' | 'en';

interface CustomerMessageFormProps {
  orderId: string;
  lang?: TrackLang;
}

const MESSAGES_DICT: Record<
  TrackLang,
  {
    title: string;
    subtitle: string;
    placeholder: string;
    emptyError: string;
    sentSuccess: string;
    sending: string;
    sendButton: string;
  }
> = {
  ar: {
    title: 'هل لديكِ استفسار أو ملاحظة؟',
    subtitle: 'أرسلي رسالتكِ مباشرة إلى فريق الاستقبال وسنتواصل معكِ عبر واتساب.',
    placeholder: 'اكتبي رسالتكِ هنا...',
    emptyError: 'يرجى كتابة رسالتك أولاً',
    sentSuccess: 'تم إرسال رسالتكِ بنجاح، سنقوم بالرد عليكِ قريباً.',
    sending: 'جاري الإرسال...',
    sendButton: 'إرسال الرسالة',
  },
  tr: {
    title: 'Sorunuz veya notunuz mu var?',
    subtitle: 'Mesajınızı doğrudan ekibimize gönderin, WhatsApp üzerinden size ulaşalım.',
    placeholder: 'Mesajınızı buraya yazın...',
    emptyError: 'Lütfen önce mesajınızı yazın',
    sentSuccess: 'Mesajınız başarıyla gönderildi, en kısa sürede dönüş yapacağız.',
    sending: 'Gönderiliyor...',
    sendButton: 'Mesajı Gönder',
  },
  en: {
    title: 'Have a question or note?',
    subtitle: 'Send your message directly to our team and we will contact you via WhatsApp.',
    placeholder: 'Write your message here...',
    emptyError: 'Please write your message first',
    sentSuccess: 'Your message has been sent successfully. We will reply soon.',
    sending: 'Sending...',
    sendButton: 'Send Message',
  },
};

export default function CustomerMessageForm({
  orderId,
  lang = 'ar',
}: CustomerMessageFormProps) {
  const t = MESSAGES_DICT[lang] || MESSAGES_DICT.ar;

  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSent(false);

    if (!message.trim()) {
      setError(t.emptyError);
      return;
    }

    setIsSending(true);
    const res = await sendCustomerMessageAction({
      orderId,
      message: message.trim(),
    });
    setIsSending(false);

    if (res.error) {
      setError(res.error);
      return;
    }

    setMessage('');
    setSent(true);
  };

  return (
    <div className="rounded-2xl border border-[#B8CFB3] bg-white p-5">
      <div className="mb-3 flex items-center gap-2">
        <MessageSquare className="h-5 w-5 text-[#84A282]" />
        <h2 className="text-base font-black text-[#1A1B1E]">{t.title}</h2>
      </div>
      <p className="mb-4 text-sm text-[#1A1B1E]/65">{t.subtitle}</p>

      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          rows={3}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (sent) setSent(false);
          }}
          placeholder={t.placeholder}
          maxLength={600}
          className="w-full resize-none rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] p-3 text-base text-[#1A1B1E] placeholder:text-[#1A1B1E]/40 focus:border-[#84A282] focus:outline-none"
        />

        {error && (
          <p className="rounded-xl bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">
            {error}
          </p>
        )}

        {sent && (
          <div className="flex items-center gap-2 rounded-xl bg-[#84A282]/15 px-3 py-2.5 text-sm font-bold text-[#1A1B1E]">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#84A282]" />
            <span>{t.sentSuccess}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={isSending}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#84A282] px-4 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-60"
        >
          {isSending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )}
          <span>{isSending ? t.sending : t.sendButton}</span>
        </button>
      </form>
    </div>
  );
}