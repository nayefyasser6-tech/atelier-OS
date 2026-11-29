import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Scissors, Layers, Calendar, FolderOpen, ShieldCheck, Users, ArrowLeft, ArrowRight } from 'lucide-react';
import PublicLayout from '@/components/public/PublicLayout';
import { getPublicLang } from '@/lib/i18n/get-public-lang';
import { getPublicPagesDict } from '@/lib/i18n/public-pages';

export const metadata: Metadata = {
  title: 'About Us | Atelier OS',
  description: 'Learn about Atelier OS and how we digitize tailoring factories and fashion ateliers.',
};

const PILLAR_ICONS = [Layers, Calendar, FolderOpen, ShieldCheck];

export default function AboutPage() {
  const lang = getPublicLang();
  const dict = getPublicPagesDict(lang);
  const a = dict.about;
  const ArrowIcon = dict.dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <PublicLayout>
      <section className="py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6E2E9] text-[#1A1B1E] text-xs font-bold mb-5">
            <Scissors className="w-3.5 h-3.5 text-[#84A282]" />
            {a.badge}
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-[#1A1B1E] leading-tight mb-5">
            {a.title}
          </h1>
          <p className="text-base sm:text-lg text-[#1A1B1E]/75 max-w-2xl mx-auto leading-relaxed">
            {a.subtitlePrefix}
            <strong>{a.subtitleBrand}</strong>
            {a.subtitleSuffix}
          </p>
        </div>
      </section>

      <section className="pb-14 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto rounded-2xl border border-[#B8CFB3] bg-white p-6 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-black text-[#1A1B1E] mb-4">{a.storyTitle}</h2>
              <p className="text-sm sm:text-base text-[#1A1B1E]/80 leading-relaxed mb-4">{a.storyP1}</p>
              <p className="text-sm sm:text-base text-[#1A1B1E]/80 leading-relaxed">{a.storyP2}</p>
            </div>

            <div className="rounded-xl bg-[#FEFAF3] border border-[#B8CFB3]/70 p-6 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#84A282] text-[#FEFAF3] flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-[#1A1B1E]">{a.visionTitle}</h3>
                  <p className="text-xs text-[#1A1B1E]/65">{a.visionSub}</p>
                </div>
              </div>
              <p className="text-sm text-[#1A1B1E]/80 leading-relaxed">{a.visionDesc}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 px-4 sm:px-6 border-t border-[#B8CFB3]/50 bg-white/50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-[#1A1B1E] text-center mb-10">
            {a.pillarsTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {a.pillars.map((item, idx) => {
              const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
              return (
                <div key={item.title} className="rounded-2xl border border-[#B8CFB3]/80 bg-[#FEFAF3] p-6">
                  <div className="w-10 h-10 rounded-xl bg-[#84A282]/15 text-[#84A282] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-black text-[#1A1B1E] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#1A1B1E]/75 leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto rounded-2xl bg-[#84A282] text-[#FEFAF3] p-8 sm:p-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-black mb-3">{a.ctaTitle}</h2>
          <p className="text-sm sm:text-base text-[#FEFAF3]/90 max-w-xl mx-auto mb-7">{a.ctaDesc}</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#FEFAF3] text-[#1A1B1E] font-black text-sm hover:bg-[#F6E2E9] transition-colors flex items-center justify-center gap-2"
            >
              <span>{a.ctaStart}</span>
              <ArrowIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-[#FEFAF3]/60 text-[#FEFAF3] font-bold text-sm hover:bg-[#FEFAF3]/10 transition-colors"
            >
              {a.ctaContact}
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}