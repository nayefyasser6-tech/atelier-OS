'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, LogOut, Menu, User, X } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { dictionary, type Locale } from '@/lib/i18n/dictionaries';
import {
  getPublicPagesDict,
  type PublicLang,
  type PublicPagesDict,
} from '@/lib/i18n/public-pages';

interface PublicLangContextValue {
  lang: PublicLang;
  dict: PublicPagesDict;
  changeLang: (nextLang: PublicLang) => void;
}

const PublicLangContext = createContext<PublicLangContextValue>({
  lang: 'ar',
  dict: getPublicPagesDict('ar'),
  changeLang: () => {},
});

export function usePublicLang() {
  return useContext(PublicLangContext);
}

function readLangCookie(): PublicLang {
  if (typeof document === 'undefined') return 'ar';
  const match = document.cookie.match(/(?:^|;\s*)public_lang=(ar|tr|en)/);
  if (match && (match[1] === 'ar' || match[1] === 'tr' || match[1] === 'en')) {
    return match[1];
  }
  return 'ar';
}

const FOOTER_TAGLINE: Record<Locale, string> = {
  ar: 'نظام التشغيل المصمم خصيصاً ليرافق مصانع الخياطة في رحلة تحولهم الرقمي.',
  en: 'The operating system built specifically to guide tailoring factories through their digital transformation.',
  tr: 'Terzi atölyeleri ve moda evlerinin dijital dönüşümü için özel olarak tasarlanmış işletim sistemi.',
};

const WORKSPACE_LABEL: Record<Locale, string> = {
  ar: 'مساحة العمل',
  en: 'Workspace',
  tr: 'Çalışma Alanı',
};

const LOGOUT_LABEL: Record<Locale, string> = {
  ar: 'خروج',
  en: 'Log out',
  tr: 'Çıkış',
};

interface PublicLayoutProps {
  children: React.ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [lang, setLang] = useState<PublicLang>('ar');
  const [authUser, setAuthUser] = useState<{ name: string } | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setLang(readLangCookie());

    const supabase = createClient();

    supabase.auth.getUser().then(({ data: { user } }) => {
      if (user) {
        const displayName =
          (user.user_metadata?.full_name as string | undefined) ||
          user.email?.split('@')[0] ||
          '';
        setAuthUser({ name: displayName });
      } else {
        setAuthUser(null);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const displayName =
          (session.user.user_metadata?.full_name as string | undefined) ||
          session.user.email?.split('@')[0] ||
          '';
        setAuthUser({ name: displayName });
      } else {
        setAuthUser(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    setAuthUser(null);
    setMobileMenuOpen(false);
    router.refresh();
  };

  const changeLang = (nextLang: PublicLang) => {
    setLang(nextLang);
    document.cookie = `public_lang=${nextLang}; path=/; max-age=31536000; SameSite=Lax`;
    router.refresh();
  };

  const t = dictionary[lang];
  const dict = getPublicPagesDict(lang);

  const navLinks = [
    { href: '/pricing', label: t.nav.pricing },
    { href: '/about', label: t.nav.about },
    { href: '/contact', label: t.nav.contact },
  ];

  return (
    <PublicLangContext.Provider value={{ lang, dict, changeLang }}>
      <div
        dir={t.dir}
        className="min-h-screen flex flex-col bg-[#FEFAF3] text-[#1A1B1E] font-sans selection:bg-[#B8CFB3] selection:text-[#1A1B1E] overflow-x-hidden"
      >
        {/* 1. Header */}
        <header className="sticky top-0 z-50 bg-[#FEFAF3]/95 backdrop-blur-lg border-b border-[#E5E0D8]">
          <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
            <div className="flex items-center gap-12">
              <Link
                href="/"
                className="text-3xl font-black text-[#84A282] tracking-tight"
              >
                {t.brand}
              </Link>

              <nav className="hidden lg:flex items-center gap-14">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`text-lg font-extrabold transition ${
                        isActive
                          ? 'text-[#84A282]'
                          : 'text-[#1A1B1E] hover:text-[#84A282]'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="flex items-center gap-3 md:gap-4">
              {authUser ? (
                <>
                  <div className="hidden md:flex items-center gap-2 text-sm font-bold text-[#1A1B1E]">
                    <User className="w-4 h-4 text-[#84A282]" />
                    <span className="max-w-[140px] truncate">{authUser.name}</span>
                  </div>
                  <Link
                    href="/workspace"
                    className="hidden sm:inline-flex items-center gap-2 text-sm md:text-base font-bold bg-[#84A282] text-white px-5 py-2.5 rounded-lg hover:bg-[#6c876b] transition shadow-md"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>{WORKSPACE_LABEL[lang]}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    title={LOGOUT_LABEL[lang]}
                    className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-[#1A1B1E] bg-white border border-[#E5E0D8] px-3.5 py-2.5 rounded-lg hover:bg-[#F6E2E9]/60 transition"
                  >
                    <LogOut className="w-4 h-4 text-[#84A282]" />
                    <span className="hidden md:inline">{LOGOUT_LABEL[lang]}</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/login"
                    className="hidden md:block text-base font-bold text-[#1A1B1E] hover:text-[#84A282] transition"
                  >
                    {t.auth.login}
                  </Link>
                  <Link
                    href="/register"
                    className="hidden sm:inline-block text-base font-bold bg-[#84A282] text-white px-7 py-3 rounded-lg hover:bg-[#6c876b] transition shadow-md"
                  >
                    {t.auth.register}
                  </Link>
                </>
              )}

              {/* زر القائمة للجوال */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden p-2 rounded-lg border border-[#E5E0D8] text-[#1A1B1E] hover:bg-[#F6E2E9]/50 transition"
                aria-label="Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>

          {/* قائمة الجوال المنسدلة */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-[#E5E0D8] bg-[#FEFAF3] px-6 py-5 space-y-4">
              <nav className="flex flex-col space-y-2">
                {navLinks.map((link) => {
                  const isActive = pathname === link.href;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`px-3 py-2.5 rounded-lg text-base font-extrabold transition ${
                        isActive
                          ? 'bg-[#84A282]/15 text-[#84A282]'
                          : 'text-[#1A1B1E] hover:bg-[#F6E2E9]/50'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-[#E5E0D8] flex flex-col gap-3">
                {authUser ? (
                  <>
                    <div className="flex items-center justify-center gap-2 px-4 py-2 text-sm font-bold text-[#1A1B1E]">
                      <User className="w-4 h-4 text-[#84A282]" />
                      <span className="truncate">{authUser.name}</span>
                    </div>
                    <Link
                      href="/workspace"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#84A282] text-base font-bold text-white shadow-md"
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      <span>{WORKSPACE_LABEL[lang]}</span>
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#E5E0D8] bg-white text-base font-bold text-[#1A1B1E] hover:bg-[#F6E2E9]/50 transition"
                    >
                      <LogOut className="w-4 h-4 text-[#84A282]" />
                      <span>{LOGOUT_LABEL[lang]}</span>
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full text-center px-5 py-3 rounded-lg border border-[#E5E0D8] bg-white text-base font-bold text-[#1A1B1E]"
                    >
                      {t.auth.login}
                    </Link>
                    <Link
                      href="/register"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full text-center px-5 py-3 rounded-lg bg-[#84A282] text-base font-bold text-white shadow-md"
                    >
                      {t.auth.register}
                    </Link>
                  </>
                )}
              </div>
            </div>
          )}
        </header>

        {/* المحتوى الرئيسي */}
        <main className="flex-1">{children}</main>

        {/* 2. Fat Footer */}
        <footer className="bg-[#FEFAF3] text-[#1A1B1E] pt-24 pb-8 px-6 md:px-12 border-t border-[#E5E0D8]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-1">
              <div className="text-3xl font-black text-[#84A282] mb-6">
                {t.brand}
              </div>
              <p className="text-neutral-500 font-medium leading-relaxed">
                {FOOTER_TAGLINE[lang]}
              </p>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-[#1A1B1E]">
                {t.footer.product}
              </h4>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="/pricing"
                    className="text-neutral-600 font-medium hover:text-[#84A282] transition"
                  >
                    {t.nav.pricing}
                  </Link>
                </li>
                <li>
                  <Link
                    href={authUser ? '/workspace' : '/login'}
                    className="text-neutral-600 font-medium hover:text-[#84A282] transition"
                  >
                    {authUser ? WORKSPACE_LABEL[lang] : t.auth.login}
                  </Link>
                </li>
                {!authUser && (
                  <li>
                    <Link
                      href="/register"
                      className="text-neutral-600 font-medium hover:text-[#84A282] transition"
                    >
                      {t.auth.register}
                    </Link>
                  </li>
                )}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-[#1A1B1E]">
                {t.footer.company}
              </h4>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="/about"
                    className="text-neutral-600 font-medium hover:text-[#84A282] transition"
                  >
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="text-neutral-600 font-medium hover:text-[#84A282] transition"
                  >
                    {t.nav.contact}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold mb-6 text-[#1A1B1E]">
                {t.footer.legal}
              </h4>
              <ul className="space-y-4">
                <li>
                  <Link
                    href="/privacy"
                    className="text-neutral-600 font-medium hover:text-[#84A282] transition"
                  >
                    {t.footer.privacy}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="text-neutral-600 font-medium hover:text-[#84A282] transition"
                  >
                    {t.footer.terms}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between pt-8 border-t border-neutral-200">
            <select
              value={lang}
              onChange={(e) => changeLang(e.target.value as PublicLang)}
              aria-label="Language"
              className="bg-white text-[#1A1B1E] border border-neutral-300 font-bold rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-[#84A282] mb-6 md:mb-0 shadow-sm cursor-pointer"
            >
              <option value="ar">العربية (Arabic)</option>
              <option value="en">English (US)</option>
              <option value="tr">Türkçe (TR)</option>
            </select>

            <div className="text-neutral-500 font-medium text-sm">
              {t.footer.copyright}
            </div>
          </div>
        </footer>
      </div>
    </PublicLangContext.Provider>
  );
}