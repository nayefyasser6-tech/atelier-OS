import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Check, Clock, ShieldCheck, ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react';
import PublicLayout from '@/components/public/PublicLayout';
import { getPublicLang } from '@/lib/i18n/get-public-lang';
import { getPublicPagesDict } from '@/lib/i18n/public-pages';
import { createClient } from '@/utils/supabase/server';

export const metadata: Metadata = {
  title: 'Pricing | Atelier OS',
  description: 'Simple, transparent pricing for tailoring factories and fashion ateliers with a 48-hour free trial.',
};

export default async function PricingPage() {
  const lang = getPublicLang();
  const dict = getPublicPagesDict(lang);
  const p = dict.pricing;
  const ArrowIcon = dict.dir === 'rtl' ? ArrowLeft : ArrowRight;
  const paymentUrl = process.env.NEXT_PUBLIC_SHOPIER_PAYMENT_URL;

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const isLoggedIn = Boolean(user);

  return (
    <PublicLayout>
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6E2E9] text-[#1A1B1E] text-xs font-bold mb-5">
            <Clock className="w-3.5 h-3.5 text-[#84A282]" />
            {p.badge}
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-[#1A1B1E] leading-tight mb-4">
            {p.title}
          </h1>
          <p className="text-base sm:text-lg text-[#1A1B1E]/75 max-w-2xl mx-auto leading-relaxed">
            {p.subtitle}
          </p>
        </div>
      </section>

      <section className="pb-16 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* الباقة المجانية */}
          <div className="rounded-2xl border border-[#B8CFB3] bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-black text-[#1A1B1E]">{p.trialTitle}</h2>
                <span className="px-3 py-1 rounded-full bg-[#FEFAF3] border border-[#B8CFB3] text-xs font-bold text-[#84A282]">
                  {p.trialBadge}
                </span>
              </div>
              <p className="text-sm text-[#1A1B1E]/70 mb-6">{p.trialDesc}</p>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-[#1A1B1E]">$0</span>
                <span className="text-sm text-[#1A1B1E]/60">{p.trialPeriod}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {p.trialFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-[#1A1B1E]/85">
                    <Check className="w-4 h-4 text-[#84A282] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={isLoggedIn ? '/workspace' : '/register'}
              className="w-full py-3.5 px-5 rounded-xl border-2 border-[#84A282] text-[#84A282] font-black text-sm text-center hover:bg-[#84A282] hover:text-[#FEFAF3] transition-colors flex items-center justify-center gap-2"
            >
              <span>{p.trialCta}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
          </div>

          {/* باقة الاحتراف */}
          <div className="rounded-2xl border-2 border-[#84A282] bg-white p-6 sm:p-8 flex flex-col justify-between relative shadow-sm">
            <div className="absolute -top-3.5 end-6 px-3.5 py-1 rounded-full bg-[#84A282] text-[#FEFAF3] text-xs font-bold">
              {p.proPopular}
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-black text-[#1A1B1E]">{p.proTitle}</h2>
                <span className="px-3 py-1 rounded-full bg-[#F6E2E9] text-xs font-bold text-[#1A1B1E]">
                  {p.proBadge}
                </span>
              </div>
              <p className="text-sm text-[#1A1B1E]/70 mb-6">{p.proDesc}</p>

              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-black text-[#84A282]">$100</span>
                <span className="text-sm text-[#1A1B1E]/60">{p.proPeriod}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {p.proFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-[#1A1B1E]/85">
                    <Check className="w-4 h-4 text-[#84A282] shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {isLoggedIn && paymentUrl ? (
              <a
                href={paymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-[#84A282] text-[#FEFAF3] font-black text-sm text-center hover:bg-[#739171] transition-colors flex items-center justify-center gap-2"
              >
                <span>{p.proCta}</span>
                <ArrowIcon className="w-4 h-4" />
              </a>
            ) : (
              <Link
                href="/register"
                className="w-full py-3.5 px-5 rounded-xl bg-[#84A282] text-[#FEFAF3] font-black text-sm text-center hover:bg-[#739171] transition-colors flex items-center justify-center gap-2"
              >
                <span>{p.proCta}</span>
                <ArrowIcon className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>

        <div className="max-w-5xl mx-auto mt-8 rounded-xl bg-[#F6E2E9]/50 border border-[#B8CFB3]/60 p-4 flex items-center justify-center gap-2.5 text-xs sm:text-sm text-[#1A1B1E]/80 text-center">
          <ShieldCheck className="w-5 h-5 text-[#84A282] shrink-0" />
          <span>{p.securityNote}</span>
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 border-t border-[#B8CFB3]/50 bg-white/50">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-8">
            <HelpCircle className="w-5 h-5 text-[#84A282]" />
            <h2 className="text-2xl font-black text-[#1A1B1E]">{p.faqTitle}</h2>
          </div>

          <div className="space-y-4">
            {p.faqs.map((item) => (
              <div key={item.q} className="rounded-xl border border-[#B8CFB3]/70 bg-[#FEFAF3] p-5">
                <h3 className="text-base font-black text-[#1A1B1E] mb-2">{item.q}</h3>
                <p className="text-sm text-[#1A1B1E]/75 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}