import React from "react";
import type { Metadata } from "next";
import {
  FileText,
  CreditCard,
  UserCheck,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import PublicLayout from "@/components/public/PublicLayout";
import { getPublicLang } from "@/lib/i18n/get-public-lang";
import { getPublicPagesDict } from "@/lib/i18n/public-pages";

export const metadata: Metadata = {
  title: "Terms of Use | Atelier OS",
  description: "Terms and conditions for using Atelier OS.",
};

const SECTION_ICONS = [UserCheck, CreditCard, FileText, RefreshCw, AlertCircle];

export default function TermsPage() {
  const lang = getPublicLang();
  const tm = getPublicPagesDict(lang).terms;

  return (
    <PublicLayout>
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10 pb-8 border-b border-[#B8CFB3]/60">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6E2E9] text-xs font-bold text-[#1A1B1E] mb-4">
              <FileText className="w-3.5 h-3.5 text-[#84A282]" />
              {tm.badge}
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#1A1B1E] mb-3">
              {tm.title}
            </h1>
            <p className="text-sm sm:text-base text-[#1A1B1E]/75 leading-relaxed">
              {tm.introPrefix}
              <strong>{tm.introBrand}</strong>
              {tm.introSuffix}
            </p>
            <p className="text-xs text-[#1A1B1E]/55 mt-3">{tm.lastUpdated}</p>
          </div>

          <div className="space-y-6">
            {tm.sections.map((section, idx) => {
              const Icon = SECTION_ICONS[idx % SECTION_ICONS.length];
              return (
                <div
                  key={section.title}
                  className="rounded-2xl border border-[#B8CFB3]/80 bg-white p-6 sm:p-7"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-[#84A282]/15 text-[#84A282] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-lg sm:text-xl font-black text-[#1A1B1E]">
                      {section.title}
                    </h2>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#1A1B1E]/80 leading-relaxed list-disc ps-5">
                    {section.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="mt-10 pt-6 border-t border-[#B8CFB3]/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#1A1B1E]/70">
            <span>{tm.footerNote}</span>
            <div className="flex items-center gap-4 font-bold">
              <Link href="/privacy" className="text-[#84A282] hover:underline">
                {tm.privacyLink}
              </Link>
              <Link href="/contact" className="text-[#84A282] hover:underline">
                {tm.contactLink}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
