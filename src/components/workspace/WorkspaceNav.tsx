'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ClipboardList,
  Inbox,
  Scissors,
  Calendar,
  Shirt,
  Sparkles,
  FolderOpen,
  Settings,
  MoreVertical,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

interface WorkspaceNavProps {
  role: string;
  factoryName?: string | null;
  factoryLogo?: string | null;
}

export default function WorkspaceNav({
  role,
  factoryName,
  factoryLogo,
}: WorkspaceNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { t, lang } = useWorkspaceLang();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  if (pathname?.startsWith('/workspace/admin')) {
    return null;
  }

  const handleLogout = async () => {
    setLoggingOut(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/login');
    router.refresh();
  };

  const loggingOutLabel =
    lang === 'tr'
      ? 'Çıkış yapılıyor...'
      : lang === 'en'
      ? 'Logging out...'
      : 'جاري الخروج...';

  const navItems = [
    {
      href: '/workspace',
      label: t.nav.orders,
      icon: ClipboardList,
      visible: role === 'admin' || role === 'sales',
      isActive: pathname === '/workspace' || pathname.startsWith('/workspace/orders'),
    },
    {
      href: '/workspace/messages',
      label: t.nav.messages,
      icon: Inbox,
      visible: role === 'admin' || role === 'sales',
      isActive: pathname.startsWith('/workspace/messages'),
    },
    {
      href: '/workspace/cutter',
      label: t.nav.cutter,
      icon: Scissors,
      visible: role === 'admin' || role === 'cutter',
      isActive: pathname.startsWith('/workspace/cutter'),
    },
    {
      href: '/workspace/tailor',
      label: t.nav.tailor,
      icon: Shirt,
      visible: role === 'admin' || role === 'tailor',
      isActive: pathname.startsWith('/workspace/tailor'),
    },
    {
      href: '/workspace/embellishment',
      label: t.nav.embellishment,
      icon: Sparkles,
      visible: role === 'admin' || role === 'embellisher',
      isActive: pathname.startsWith('/workspace/embellishment'),
    },
    {
      href: '/workspace/calendar',
      label: t.nav.calendar,
      icon: Calendar,
      visible: role === 'admin' || role === 'sales' || role === 'cutter',
      isActive: pathname.startsWith('/workspace/calendar'),
    },
    {
      href: '/workspace/models',
      label: t.nav.models,
      icon: FolderOpen,
      visible: true,
      isActive: pathname.startsWith('/workspace/models'),
    },
    {
      href: '/workspace/admin',
      label: t.nav.admin,
      icon: Settings,
      visible: role === 'admin',
      isActive: pathname.startsWith('/workspace/admin'),
    },
  ].filter((item) => item.visible);

  const activeItem = navItems.find((item) => item.isActive) ?? navItems[0];

  return (
    <nav className="sticky top-0 z-30 w-full border-b border-[#B8CFB3] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6 lg:px-8">
        {/* عرض الجوال */}
        <div className="flex w-full items-center justify-between md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] text-neutral-900 transition-colors hover:bg-[#B8CFB3]/30"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <div className="flex items-center gap-2 min-w-0">
            {factoryLogo && (
              <img
                src={factoryLogo}
                alt={factoryName || 'Logo'}
                className="h-7 w-7 rounded-lg object-contain border border-[#B8CFB3]/60 bg-white p-0.5 shrink-0"
              />
            )}
            <span className="text-sm font-black text-[#84A282] truncate">
              {activeItem?.label || factoryName || 'Atelier OS'}
            </span>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setAccountMenuOpen((prev) => !prev)}
              aria-label="Account"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-neutral-500 hover:bg-[#FEFAF3] hover:text-neutral-900"
            >
              <MoreVertical className="h-5 w-5" />
            </button>

            {accountMenuOpen && (
              <div className="absolute end-0 mt-1.5 w-44 rounded-xl border border-[#B8CFB3] bg-white p-1.5 shadow-lg z-50">
                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-neutral-800 hover:bg-[#F6E2E9] transition"
                >
                  <LogOut className="h-4 w-4 shrink-0" />
                  <span>{loggingOut ? loggingOutLabel : t.nav.logout}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* عرض الكمبيوتر والتابلت */}
        <div className="hidden w-full items-center justify-between gap-3 md:flex">
          {/* هوية المصنع (اللوغو والاسم) */}
          {(factoryLogo || factoryName) && (
            <div className="flex items-center gap-2 shrink-0 pe-2 border-e border-[#B8CFB3]/60">
              {factoryLogo && (
                <img
                  src={factoryLogo}
                  alt={factoryName || 'Logo'}
                  className="h-8 w-8 rounded-lg object-contain border border-[#B8CFB3]/60 bg-white p-0.5"
                />
              )}
              {factoryName && (
                <span className="text-sm font-black text-[#1A1B1E] max-w-[130px] truncate">
                  {factoryName}
                </span>
              )}
            </div>
          )}

          {/* روابط الأقسام */}
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-xs lg:text-sm font-black transition-colors ${
                    item.isActive
                      ? 'bg-[#84A282] text-white shadow-sm'
                      : 'text-neutral-700 hover:bg-[#FEFAF3] hover:text-neutral-900'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* قائمة 3 نقاط المخبّأة لتسجيل الخروج */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setAccountMenuOpen((prev) => !prev)}
              aria-label="Account"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-neutral-500 hover:bg-[#FEFAF3] hover:text-neutral-900 transition"
            >
              <MoreVertical className="h-4 w-4" />
            </button>

            {accountMenuOpen && (
              <div className="absolute end-0 mt-1.5 w-44 rounded-xl border border-[#B8CFB3] bg-white p-1.5 shadow-lg z-50">
                <button
                  type="button"
                  disabled={loggingOut}
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-bold text-neutral-800 hover:bg-[#F6E2E9] transition"
                >
                  <LogOut className="h-4 w-4 shrink-0" />
                  <span>{loggingOut ? loggingOutLabel : t.nav.logout}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* القائمة المنسدلة للجوال */}
      {mobileOpen && (
        <div className="border-t border-[#B8CFB3]/70 bg-white px-3 py-2.5 shadow-md md:hidden">
          {factoryName && (
            <div className="mb-2 flex items-center gap-2 border-b border-[#B8CFB3]/40 pb-2 px-2">
              {factoryLogo && (
                <img
                  src={factoryLogo}
                  alt={factoryName}
                  className="h-6 w-6 rounded object-contain"
                />
              )}
              <span className="text-xs font-black text-[#1A1B1E]">
                {factoryName}
              </span>
            </div>
          )}
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-black transition-colors ${
                    item.isActive
                      ? 'bg-[#84A282] text-white'
                      : 'text-neutral-800 hover:bg-[#FEFAF3]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </nav>
  );
}