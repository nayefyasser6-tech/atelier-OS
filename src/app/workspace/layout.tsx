import { ReactNode } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import WorkspaceNav from '@/components/workspace/WorkspaceNav';
import { LanguageProvider } from '@/components/workspace/LanguageProvider';
import { getWorkspaceDict, type WorkspaceLang } from '@/lib/i18n/workspace';

export default async function WorkspaceLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login');
  }

  const { data: userData } = await supabase
    .from('users')
    .select(`
      role,
      factories (
        name,
        logo_url,
        language,
        subscription_status,
        trial_ends_at
      )
    `)
    .eq('id', user.id)
    .single();

  const userRole = userData?.role || 'worker';
  const factory = Array.isArray(userData?.factories)
    ? userData?.factories[0]
    : userData?.factories;

  const lang: WorkspaceLang =
    factory?.language === 'tr' || factory?.language === 'en' ? factory.language : 'ar';
  const t = getWorkspaceDict(lang);

  let isSubscriptionActive = false;
  let daysLeft: number | null = null;

  if (factory) {
    if (factory.trial_ends_at) {
      const now = new Date();
      const trialEnd = new Date(factory.trial_ends_at);
      daysLeft = Math.ceil((trialEnd.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    }

    if (factory.subscription_status === 'active') {
      isSubscriptionActive = true;
    } else if (factory.subscription_status === 'trial' && factory.trial_ends_at) {
      const now = new Date();
      const trialEnd = new Date(factory.trial_ends_at);
      isSubscriptionActive = now < trialEnd;
    }
  }

  const showExpiryBanner =
    userRole === 'admin' &&
    isSubscriptionActive &&
    daysLeft !== null &&
    daysLeft <= 3 &&
    daysLeft >= 0;

  const paymentUrl =
    process.env.NEXT_PUBLIC_SHOPIER_PAYMENT_URL ||
    process.env.NEXT_PUBLIC_PAYMENT_URL ||
    '/pricing';

  if (!isSubscriptionActive && userRole !== 'admin') {
    return (
      <div dir={t.dir} className="min-h-screen bg-[#FEFAF3] text-[#84A282] flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-4">
          <div className="w-16 h-16 bg-[#B8CFB3] text-white rounded-full flex items-center justify-center mx-auto">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.83M11.42 15.17l3.878-3.9M11.42 15.17l-3.9 3.878m3.9-3.878l.53-.53m-5.02-1.423l-1.52 1.52m2.828-2.828l-1.52-1.52M12 5.25v2.25m0-4.5v1.5m0 11.25v1.5m0-13.5h.5m-.5 0H11m4.5 4.5h2.25m-4.5 0h1.5m-11.25 0h2.25m-4.5 0h1.5" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold">{t.layout.maintenanceTitle}</h1>
          <p className="text-gray-600">{t.layout.maintenanceDesc}</p>
        </div>
      </div>
    );
  }

  return (
    <LanguageProvider lang={lang}>
      <div dir={t.dir} className="relative min-h-screen bg-[#FEFAF3]">
        <div className={`transition-all duration-300 ${!isSubscriptionActive ? 'blur-md pointer-events-none select-none opacity-60' : ''}`}>
          {showExpiryBanner && daysLeft !== null && (
            <div className="w-full bg-[#F6E2E9] border-b border-[#B8CFB3] px-4 py-2 text-center text-xs sm:text-sm font-bold text-[#1A1B1E] flex flex-wrap items-center justify-center gap-3">
              <span>{t.layout.expiryBanner(daysLeft)}</span>
              <Link
                href="/pricing"
                className="rounded-lg bg-[#84A282] px-3 py-1 text-xs font-bold text-white hover:opacity-90 transition"
              >
                {t.layout.renewSubscription}
              </Link>
            </div>
          )}

          <WorkspaceNav
            role={userRole}
            factoryName={factory?.name ?? null}
            factoryLogo={factory?.logo_url ?? null}
          />
          <main className="p-3 sm:p-6">
            {children}
          </main>
        </div>

        {!isSubscriptionActive && userRole === 'admin' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/10">
            <div className="max-w-md w-full bg-white border border-[#B8CFB3] rounded-2xl shadow-xl p-8 text-center relative">
              <div className="w-14 h-14 bg-[#F6E2E9] text-[#84A282] rounded-full flex items-center justify-center mx-auto mb-6">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-7 h-7">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
                </svg>
              </div>

              <h1 className="text-2xl font-bold text-[#84A282] mb-2">{t.layout.paywallTitle}</h1>
              <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                {t.layout.paywallDesc}
              </p>

              <a
                href={paymentUrl}
                target={paymentUrl.startsWith('http') ? '_blank' : undefined}
                rel={paymentUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="block w-full bg-[#84A282] hover:bg-[#B8CFB3] text-white font-semibold py-3.5 px-6 rounded-xl transition-colors mb-4"
              >
                {t.layout.payNow}
              </a>

              <div className="text-xs text-gray-500 mt-4">
                <Link href="/pricing" className="inline-block underline hover:text-[#84A282]">
                  {t.layout.viewPlans}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </LanguageProvider>
  );
}