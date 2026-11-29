"use client";

import Link from "next/link";
import { dictionary, Locale } from "@/lib/i18n/dictionaries";
import { CheckCircle2 } from "lucide-react";
import PublicLayout, { usePublicLang } from "@/components/public/PublicLayout";

const EXTRA_LABELS: Record<
  Locale,
  {
    badge: string;
    discover: string;
    sewingBadge: string;
  }
> = {
  ar: {
    badge: "منصة B2B سحابية لمصانع الخياطة",
    discover: "اكتشف المنصة",
    sewingBadge: "قيد الخياطة",
  },
  en: {
    badge: "B2B TAILORING SAAS PLATFORM",
    discover: "Explore Platform",
    sewingBadge: "In Sewing",
  },
  tr: {
    badge: "B2B TERZİLİK VE ATÖLYE SAAS PLATFORMU",
    discover: "Platformu Keşfet",
    sewingBadge: "Dikim Aşamasında",
  },
};

function LandingContent() {
  const { lang } = usePublicLang();
  const t = dictionary[lang];
  const extra = EXTRA_LABELS[lang];

  return (
    <>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 md:py-32 grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">
        <div className="max-w-2xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#E5E0D8] text-[#1A1B1E] text-sm font-bold tracking-wider mb-6">
            {extra.badge}
          </span>
          <h1 className="text-5xl md:text-6xl lg:text-[4rem] font-extrabold leading-[1.15] mb-8 text-[#1A1B1E]">
            {t.hero.title}
          </h1>
          <p className="text-xl md:text-2xl text-neutral-600 mb-10 leading-relaxed font-medium">
            {t.hero.sub}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/register"
              className="bg-[#84A282] text-white font-bold text-lg px-10 py-4 rounded-lg hover:bg-[#6c876b] transition shadow-lg text-center"
            >
              {t.auth.register}
            </Link>
            <Link
              href="#features"
              className="bg-white border-2 border-neutral-200 text-[#1A1B1E] font-bold text-lg px-10 py-4 rounded-lg hover:border-[#84A282] transition text-center"
            >
              {extra.discover}
            </Link>
          </div>
        </div>

        {/* CSS Mockup - Big Window */}
        <div className="relative w-full h-[500px] bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden flex-col hidden xl:flex">
          <div className="h-14 border-b border-neutral-100 bg-[#FEFAF3] flex items-center px-6 gap-3">
            <div className="w-3.5 h-3.5 rounded-full bg-red-400"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-yellow-400"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-green-400"></div>
          </div>
          <div className="flex-1 bg-[#F6E2E9]/40 p-8 flex gap-6 overflow-hidden">
            <div className="w-1/3 bg-white rounded-xl shadow-sm p-5 flex flex-col gap-4">
              <div className="w-24 h-5 bg-neutral-200 rounded"></div>
              <div className="w-full h-32 bg-[#B8CFB3]/40 rounded-lg border-2 border-[#B8CFB3] p-4 flex flex-col justify-between">
                <div className="w-1/2 h-3 bg-[#84A282] rounded"></div>
                <div className="w-full h-2 bg-white rounded"></div>
              </div>
              <div className="w-full h-32 bg-white rounded-lg border border-neutral-200 shadow-sm"></div>
            </div>
            <div className="w-1/3 bg-white rounded-xl shadow-sm p-5 flex flex-col gap-4 mt-12">
              <div className="w-24 h-5 bg-neutral-200 rounded"></div>
              <div className="w-full h-32 bg-white rounded-lg border border-neutral-200 shadow-sm"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof & Marquee */}
      <section className="bg-[#84A282] py-16 text-center border-y border-[#6c876b] overflow-hidden relative flex flex-col justify-center">
        <p className="text-white/95 font-bold text-2xl md:text-3xl tracking-wide mb-10">
          {t.socialProof}
        </p>
        <div className="flex justify-center flex-wrap gap-x-12 gap-y-6 text-white/80 text-xl font-medium px-6">
          {t.marquee.map((item, idx) => (
            <span key={idx} className="whitespace-nowrap flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#B8CFB3]"></span>
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Detailed Features Section */}
      <div id="features" className="bg-white">
        {/* Feature 1 */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-32 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="w-16 h-1 bg-[#84A282] mb-6 rounded-full"></div>
            <h2 className="text-4xl font-extrabold mb-6 leading-snug text-[#1A1B1E]">
              {t.featuresSections.kanbanTitle}
            </h2>
            <p className="text-xl text-neutral-600 leading-relaxed mb-8">
              {t.featuresSections.kanbanDesc}
            </p>
            <ul className="space-y-4">
              {t.featuresSections.kanbanPoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-4 text-lg font-medium text-neutral-800"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#84A282] shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-[#F6E2E9] rounded-[2rem] h-[500px] w-full p-8 flex items-center justify-center shadow-inner">
            <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-8 rotate-2 transform transition-transform duration-500 hover:rotate-0">
              <div className="w-24 h-3 bg-[#84A282] rounded-full mb-6"></div>
              <div className="h-5 w-3/4 bg-neutral-200 rounded mb-3"></div>
              <div className="h-5 w-1/2 bg-neutral-100 rounded mb-8"></div>
              <div className="flex justify-between items-center border-t pt-6">
                <div className="flex gap-2">
                  <div className="w-10 h-10 rounded-full bg-[#B8CFB3] border-2 border-white shadow-sm"></div>
                  <div className="w-10 h-10 rounded-full bg-neutral-200 border-2 border-white shadow-sm -ml-4"></div>
                </div>
                <div className="text-sm font-bold px-4 py-2 bg-[#84A282]/10 text-[#84A282] rounded-full">
                  {extra.sewingBadge}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature 2 (Reversed) */}
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-32 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center border-t border-neutral-100">
          <div className="bg-[#B8CFB3] rounded-[2rem] h-[500px] w-full p-8 flex items-center justify-center shadow-inner order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-6 w-full max-w-md">
              <div className="bg-white h-40 rounded-xl shadow-lg border border-white/50 p-4">
                <div className="w-10 h-10 rounded bg-[#F6E2E9] mb-4"></div>
                <div className="w-full h-3 bg-neutral-100 rounded"></div>
              </div>
              <div className="bg-white h-40 rounded-xl shadow-lg border border-white/50 p-4">
                <div className="w-10 h-10 rounded bg-neutral-100 mb-4"></div>
                <div className="w-full h-3 bg-neutral-100 rounded"></div>
              </div>
              <div className="bg-[#FEFAF3] col-span-2 h-28 rounded-xl shadow-lg p-6 flex flex-col justify-center">
                <div className="w-1/3 h-3 bg-[#84A282] rounded mb-3"></div>
                <div className="w-2/3 h-3 bg-neutral-200 rounded"></div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <div className="w-16 h-1 bg-[#84A282] mb-6 rounded-full"></div>
            <h2 className="text-4xl font-extrabold mb-6 leading-snug text-[#1A1B1E]">
              {t.featuresSections.archiveTitle}
            </h2>
            <p className="text-xl text-neutral-600 leading-relaxed mb-8">
              {t.featuresSections.archiveDesc}
            </p>
            <ul className="space-y-4">
              {t.featuresSections.archivePoints.map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-4 text-lg font-medium text-neutral-800"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#84A282] shrink-0" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Bottom CTA Section */}
      <section className="bg-[#1A1B1E] py-32 px-6 relative overflow-hidden text-center border-t-8 border-[#84A282]">
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="w-[800px] h-[800px] rounded-full bg-[#B8CFB3] absolute -top-[400px] -left-[400px] blur-3xl"></div>
          <div className="w-[800px] h-[800px] rounded-full bg-[#F6E2E9] absolute -bottom-[400px] -right-[400px] blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-black mb-8 text-white leading-tight">
            {t.cta.title}
          </h2>
          <p className="text-xl md:text-2xl text-neutral-400 mb-12 leading-relaxed">
            {t.cta.sub}
          </p>
          <Link
            href="/register"
            className="inline-block bg-[#84A282] text-white font-bold text-2xl px-14 py-6 rounded-xl hover:bg-[#6c876b] hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            {t.auth.join}
          </Link>
        </div>
      </section>
    </>
  );
}

export default function LandingPage() {
  return (
    <PublicLayout>
      <LandingContent />
    </PublicLayout>
  );
}