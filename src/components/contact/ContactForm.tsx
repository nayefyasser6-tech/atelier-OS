'use client';

import React, { useState, useTransition } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { submitContactAction } from '@/app/contact/actions';
import { usePublicLang } from '@/components/public/PublicLayout';

interface ContactFormProps {
  initialData?: {
    name?: string;
    factoryName?: string;
    email?: string;
    phone?: string;
  };
}

export default function ContactForm({ initialData }: ContactFormProps) {
  const { dict } = usePublicLang();
  const cf = dict.contactForm;

  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const result = await submitContactAction(formData);
      if (result.success) {
        setSubmitted(true);
        form.reset();
      } else {
        setError(result.error || cf.unexpectedError);
      }
    });
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-[#84A282] bg-white p-8 text-center space-y-4">
        <div className="w-14 h-14 rounded-full bg-[#84A282]/15 text-[#84A282] flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h2 className="text-xl font-black text-[#1A1B1E]">{cf.successTitle}</h2>
        <p className="text-sm text-[#1A1B1E]/75 max-w-md mx-auto leading-relaxed">
          {cf.successPrefix}
          <strong>{cf.successBrand}</strong>
          {cf.successSuffix}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="px-5 py-2.5 rounded-xl border border-[#B8CFB3] text-sm font-bold text-[#1A1B1E] hover:bg-[#FEFAF3] transition-colors"
        >
          {cf.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#B8CFB3] bg-white p-6 sm:p-8 space-y-5"
    >
      {error && (
        <div className="rounded-xl bg-[#F6E2E9] border border-[#84A282]/40 p-3.5 flex items-start gap-2.5 text-sm text-[#1A1B1E]">
          <AlertCircle className="w-5 h-5 text-[#1A1B1E] shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-sm font-bold text-[#1A1B1E]">
            {cf.nameLabel} <span className="text-[#84A282]">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            defaultValue={initialData?.name || ''}
            placeholder={cf.namePlaceholder}
            className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3]/60 px-3.5 py-2.5 text-base text-[#1A1B1E] focus:outline-none focus:border-[#84A282]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="factoryName" className="text-sm font-bold text-[#1A1B1E]">
            {cf.factoryLabel}
          </label>
          <input
            id="factoryName"
            name="factoryName"
            type="text"
            defaultValue={initialData?.factoryName || ''}
            placeholder={cf.factoryPlaceholder}
            className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3]/60 px-3.5 py-2.5 text-base text-[#1A1B1E] focus:outline-none focus:border-[#84A282]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-sm font-bold text-[#1A1B1E]">
            {cf.emailLabel} <span className="text-[#84A282]">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            dir="ltr"
            defaultValue={initialData?.email || ''}
            placeholder="name@example.com"
            className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3]/60 px-3.5 py-2.5 text-base text-[#1A1B1E] text-left focus:outline-none focus:border-[#84A282]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className="text-sm font-bold text-[#1A1B1E]">
            {cf.phoneLabel} <span className="text-[#84A282]">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            dir="ltr"
            defaultValue={initialData?.phone || ''}
            placeholder="+90 555 123 4567"
            className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3]/60 px-3.5 py-2.5 text-base text-[#1A1B1E] text-left focus:outline-none focus:border-[#84A282]"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="message" className="text-sm font-bold text-[#1A1B1E]">
          {cf.messageLabel} <span className="text-[#84A282]">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder={cf.messagePlaceholder}
          className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3]/60 px-3.5 py-2.5 text-base text-[#1A1B1E] focus:outline-none focus:border-[#84A282] resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full py-3.5 px-5 rounded-xl bg-[#84A282] text-[#FEFAF3] font-black text-sm hover:bg-[#739171] disabled:opacity-60 transition-colors flex items-center justify-center gap-2"
      >
        {isPending ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{cf.sending}</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>{cf.sendBtn}</span>
          </>
        )}
      </button>
    </form>
  );
}