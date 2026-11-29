import React from 'react';
import type { Metadata } from 'next';
import { MessageSquare, Clock, ShieldCheck } from 'lucide-react';
import PublicLayout from '@/components/public/PublicLayout';
import ContactForm from '@/components/contact/ContactForm';
import { createClient } from '@/utils/supabase/server';
import { getPublicLang } from '@/lib/i18n/get-public-lang';
import { getPublicPagesDict } from '@/lib/i18n/public-pages';

export const metadata: Metadata = {
  title: 'Contact Us | Atelier OS',
  description: 'Contact the Atelier OS support and sales team.',
};

export default async function ContactPage() {
  const lang = getPublicLang();
  const c = getPublicPagesDict(lang).contact;

  let initialData: {
    name?: string;
    factoryName?: string;
    email?: string;
    phone?: string;
  } = {};

  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (user) {
      const { data: appUser } = await supabase
        .from('users')
        .select('full_name, factory_id')
        .eq('id', user.id)
        .maybeSingle();

      let factoryName = '';
      let factoryPhone = '';

      if (appUser?.factory_id) {
        const { data: factory } = await supabase
          .from('factories')
          .select('name, phone')
          .eq('id', appUser.factory_id)
          .maybeSingle();

        factoryName = factory?.name || '';
        factoryPhone = factory?.phone || '';
      }

      initialData = {
        name: appUser?.full_name || '',
        email: user.email || '',
        factoryName,
        phone: factoryPhone,
      };
    }
  } catch {
    // زائر عادي
  }

  return (
    <PublicLayout>
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F6E2E9] text-xs font-bold text-[#1A1B1E] mb-4">
              <MessageSquare className="w-3.5 h-3.5 text-[#84A282]" />
              {c.badge}
            </div>
            <h1 className="text-3xl sm:text-4xl font-black text-[#1A1B1E] mb-3">{c.title}</h1>
            <p className="text-sm sm:text-base text-[#1A1B1E]/75 max-w-xl mx-auto leading-relaxed">
              {c.subtitle}
            </p>
          </div>

          <ContactForm initialData={initialData} />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
            <div className="rounded-xl border border-[#B8CFB3]/70 bg-[#FEFAF3] p-4 flex items-start gap-3">
              <Clock className="w-5 h-5 text-[#84A282] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-black text-[#1A1B1E]">{c.fastTitle}</h3>
                <p className="text-xs text-[#1A1B1E]/70 mt-1">{c.fastDesc}</p>
              </div>
            </div>
            <div className="rounded-xl border border-[#B8CFB3]/70 bg-[#FEFAF3] p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#84A282] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-black text-[#1A1B1E]">{c.privacyTitle}</h3>
                <p className="text-xs text-[#1A1B1E]/70 mt-1">{c.privacyDesc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}