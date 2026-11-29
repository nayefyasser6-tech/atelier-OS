import React from "react";
import type { Metadata } from "next";
import { ShieldCheck, Lock, Database, Users, EyeOff, Mail } from "lucide-react";
import Link from "next/link";
import PublicLayout from "@/components/public/PublicLayout";
import { getPublicLang } from "@/lib/i18n/get-public-lang";
import { getPublicPagesDict } from "@/lib/i18n/public-pages";

export const metadata: Metadata = {
  title: "Privacy Policy | Atelier OS",
  description:
    "How Atelier OS protects and isolates your factory and customer data.",
};

const SECTION_ICONS = [Database, Lock, EyeOff, Users, ShieldCheck];

export default function PrivacyPolicyPage() {
  const lang = getPublicLang();
  const pr = getPublicPagesDict(lang).privacy;

  return (
    <PublicLayout>
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10 pb-8 border-b border-[#B8CFB3]/60">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F6E2E9] text-xs font-bold text-[#1A1B1E] mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#84A282]" />
              {pr.badge}
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#1A1B1E] mb-3">
              {pr.title}
            </h1>
            <p className="text-sm sm:text-base text-[#1A1B1E]/75 leading-relaxed">
              {pr.introPrefix}
              <strong>{pr.introBrand}</strong>
              {pr.introSuffix}
            </p>
            <p className="text-xs text-[#1A1B1E]/55 mt-3">{pr.lastUpdated}</p>
          </div>

          <div className="space-y-6">
            {pr.sections.map((section, idx) => {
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

          <div className="mt-10 rounded-2xl bg-[#F6E2E9]/50 border border-[#B8CFB3]/70 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#84A282] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-black text-[#1A1B1E]">
                  {pr.contactTitle}
                </h3>
                <p className="text-xs text-[#1A1B1E]/70 mt-1">
                  {pr.contactDesc}
                </p>
              </div>
            </div>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl bg-[#84A282] text-[#FEFAF3] text-xs font-bold hover:bg-[#739171] transition-colors shrink-0"
            >
              {pr.contactBtn}
            </Link>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
