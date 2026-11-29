'use client';

import { useMemo, useState, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  BarChart3,
  Users,
  UserPlus,
  ShieldCheck,
  Trash2,
  Copy,
  Check,
  CreditCard,
  AlertTriangle,
  Mail,
  Lock,
  KeyRound,
  Palette,
  ArrowRight,
  PanelRightClose,
  PanelRightOpen,
  X,
  Calendar,
  CheckCircle2,
  History,
  Headphones,
  Globe,
} from 'lucide-react';
import { createClient } from '@/utils/supabase/client';
import {
  createWorkerAction,
  toggleEmbellisherQcAction,
  deleteWorkerAction,
} from '@/app/workspace/admin/actions';
import {
  updateFactoryLanguageAction,
  type FactoryLanguage,
} from '@/app/workspace/admin/language-actions';
import { WORKER_ROLES, type WorkerRole } from '@/lib/validations/team';
import BrandingSettingsForm from '@/components/admin/BrandingSettingsForm';
import PlatformNotificationsBanner, {
  type PlatformNotificationItem,
} from '@/components/workspace/PlatformNotificationsBanner';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

export interface TeamMember {
  id: string;
  full_name: string | null;
  role: string;
  can_final_qc: boolean | null;
  login_email?: string | null;
  login_password?: string | null;
}

export interface FactorySubscriptionInfo {
  id: string;
  name: string | null;
  subscription_status: string | null;
  trial_ends_at: string | null;
  created_at: string | null;
  logo_url: string | null;
  brand_primary_color: string | null;
  brand_bg_color: string | null;
  brand_bg_image_url: string | null;
  language: FactoryLanguage;
}

export interface OrderStatItem {
  id: string;
  status: string;
  is_fitting_rework: boolean | null;
  created_at: string | null;
}

interface AdminDashboardClientProps {
  currentAdminId: string;
  factory: FactorySubscriptionInfo;
  initialMembers: TeamMember[];
  orders: OrderStatItem[];
  platformNotifications: PlatformNotificationItem[];
}

type AdminTab = 'stats' | 'team' | 'subscription' | 'branding';

function generateEmailFromName(name: string): string {
  const map: Record<string, string> = {
    أ: 'a', إ: 'i', آ: 'a', ا: 'a', ب: 'b', ت: 't', ث: 'th', ج: 'j',
    ح: 'h', خ: 'kh', د: 'd', ذ: 'dh', ر: 'r', ز: 'z', س: 's', ش: 'sh',
    ص: 's', ض: 'd', ط: 't', ظ: 'z', ع: 'a', غ: 'gh', ف: 'f', ق: 'q',
    ك: 'k', ل: 'l', م: 'm', ن: 'n', ه: 'h', ة: 'a', و: 'w', ي: 'y',
    ى: 'a', ئ: 'e', ؤ: 'o',
    ç: 'c', ğ: 'g', ı: 'i', İ: 'i', ö: 'o', ş: 's', ü: 'u',
    Ç: 'c', Ğ: 'g', Ö: 'o', Ş: 's', Ü: 'u',
  };

  const transliterated = name
    .trim()
    .split('')
    .map((ch) => map[ch] ?? ch)
    .join('')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .replace(/\s+/g, '.');

  if (!transliterated) return '';
  return `${transliterated}@atelier.os`;
}

const LANGUAGE_OPTIONS: { code: FactoryLanguage; label: string; sub: string }[] = [
  { code: 'ar', label: 'العربية', sub: 'Arabic (RTL)' },
  { code: 'tr', label: 'Türkçe', sub: 'Turkish (LTR)' },
  { code: 'en', label: 'English', sub: 'English (LTR)' },
];

const PASSWORD_UI: Record<
  FactoryLanguage,
  {
    title: string;
    desc: string;
    newPass: string;
    confirmPass: string;
    saveBtn: string;
    saving: string;
    tooShort: string;
    mismatch: string;
    success: string;
    error: string;
  }
> = {
  ar: {
    title: 'كلمة مرور حساب المدير',
    desc: 'يمكنك تعيين أو تغيير كلمة مرور حسابك لتسجيل الدخول بالبريد الإلكتروني في أي وقت.',
    newPass: 'كلمة المرور الجديدة (8 أحرف على الأقل)',
    confirmPass: 'تأكيد كلمة المرور الجديدة',
    saveBtn: 'حفظ كلمة المرور',
    saving: 'جاري الحفظ...',
    tooShort: 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.',
    mismatch: 'كلمتا المرور غير متطابقتين.',
    success: 'تم تحديث كلمة المرور بنجاح. يمكنك الآن الدخول بها مع بريدك الإلكتروني.',
    error: 'تعذر تحديث كلمة المرور. يرجى المحاولة مرة أخرى.',
  },
  tr: {
    title: 'Yönetici Hesap Şifresi',
    desc: 'İstediğiniz zaman e-posta ile giriş yapabilmek için hesap şifrenizi belirleyebilir veya değiştirebilirsiniz.',
    newPass: 'Yeni Şifre (en az 8 karakter)',
    confirmPass: 'Yeni Şifreyi Onayla',
    saveBtn: 'Şifreyi Kaydet',
    saving: 'Kaydediliyor...',
    tooShort: 'Şifre en az 8 karakter olmalıdır.',
    mismatch: 'Şifreler eşleşmiyor.',
    success: 'Şifreniz başarıyla güncellendi.',
    error: 'Şifre güncellenemedi. Lütfen tekrar deneyin.',
  },
  en: {
    title: 'Admin Account Password',
    desc: 'Set or update your account password so you can sign in with email and password anytime.',
    newPass: 'New Password (min 8 characters)',
    confirmPass: 'Confirm New Password',
    saveBtn: 'Save Password',
    saving: 'Saving...',
    tooShort: 'Password must be at least 8 characters long.',
    mismatch: 'Passwords do not match.',
    success: 'Password updated successfully.',
    error: 'Could not update password. Please try again.',
  },
};

export default function AdminDashboardClient({
  currentAdminId,
  factory,
  initialMembers,
  orders,
  platformNotifications,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const { t, lang } = useWorkspaceLang();
  const passUi = PASSWORD_UI[lang] || PASSWORD_UI.ar;
  const paymentUrl = process.env.NEXT_PUBLIC_SHOPIER_PAYMENT_URL;

  const [activeTab, setActiveTab] = useState<AdminTab>('stats');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const [selectedLang, setSelectedLang] = useState<FactoryLanguage>(factory.language);
  const [langStatus, setLangStatus] = useState<string | null>(null);

  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [confirmAdminPassword, setConfirmAdminPassword] = useState('');
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonthKey = `${currentYear}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  const [selectedMonth, setSelectedMonth] = useState<string>(currentMonthKey);

  const formatDateLatin = (dateStr: string | null) => {
    if (!dateStr) return t.common.unspecified;
    const d = new Date(dateStr);
    if (Number.isNaN(d.getTime())) return t.common.unspecified;
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  };

  const monthOptions = useMemo(() => {
    const keys = new Set<string>();
    for (let m = 1; m <= 12; m++) {
      keys.add(`${currentYear}-${String(m).padStart(2, '0')}`);
    }
    orders.forEach((o) => {
      if (o.created_at) {
        const d = new Date(o.created_at);
        if (!Number.isNaN(d.getTime())) {
          keys.add(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`);
        }
      }
    });

    return Array.from(keys)
      .sort((a, b) => b.localeCompare(a))
      .map((key) => {
        const [y, m] = key.split('-').map(Number);
        const label =
          key === currentMonthKey
            ? `${t.months[m - 1]} ${y} ${t.admin.thisMonth}`
            : `${t.months[m - 1]} ${y}`;
        return { key, label };
      });
  }, [orders, currentYear, currentMonthKey, t.months, t.admin.thisMonth]);

  const stats = useMemo(() => {
    const filtered =
      selectedMonth === 'all'
        ? orders
        : orders.filter((o) => {
            if (!o.created_at) return false;
            const d = new Date(o.created_at);
            const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
            return k === selectedMonth;
          });

    return {
      totalInPeriod: filtered.length,
      deliveredInPeriod: filtered.filter((o) => o.status === 'delivered').length,
      inProgressInPeriod: filtered.filter(
        (o) => o.status !== 'delivered' && o.status !== 'ready'
      ).length,
      inFittingRework: filtered.filter(
        (o) => o.is_fitting_rework && o.status !== 'delivered'
      ).length,
      readyForDelivery: filtered.filter((o) => o.status === 'ready').length,
      allTimeTotal: orders.length,
      byStage: {
        pending: filtered.filter((o) => o.status === 'pending').length,
        cutting: filtered.filter(
          (o) => o.status === 'cutting' || o.status === 'cut_done'
        ).length,
        sewing: filtered.filter((o) => o.status === 'sewing').length,
        embellishment: filtered.filter(
          (o) => o.status === 'embellishment' || o.status === 'final_qc'
        ).length,
      },
    };
  }, [orders, selectedMonth]);

  const [members, setMembers] = useState<TeamMember[]>(initialMembers);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [emailManuallyEdited, setEmailManuallyEdited] = useState(false);
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<WorkerRole>('tailor');
  const [canFinalQc, setCanFinalQc] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [createdCreds, setCreatedCreds] = useState<{
    full_name: string;
    email: string;
    password: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedMemberId, setCopiedMemberId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const isActive = factory.subscription_status === 'active';
  const endsAt = factory.trial_ends_at ? new Date(factory.trial_ends_at) : null;
  const daysLeft = endsAt
    ? Math.ceil((endsAt.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    : null;
  const showExpiryWarning = daysLeft !== null && daysLeft <= 3 && daysLeft >= 0;

  const getRoleLabel = (r: string) => {
    const map = t.roles as Record<string, string>;
    return map[r] || r;
  };

  const handleSaveLanguage = (nextLang: FactoryLanguage) => {
    setSelectedLang(nextLang);
    setLangStatus(null);
    startTransition(async () => {
      const res = await updateFactoryLanguageAction(nextLang);
      if (res.success) {
        setLangStatus(t.admin.languageSaved);
        router.refresh();
      } else {
        setLangStatus(res.error || t.admin.languageError);
      }
    });
  };

  const handleUpdateAdminPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMessage(null);

    if (newAdminPassword.length < 8) {
      setPasswordMessage({ type: 'error', text: passUi.tooShort });
      return;
    }

    if (newAdminPassword !== confirmAdminPassword) {
      setPasswordMessage({ type: 'error', text: passUi.mismatch });
      return;
    }

    setPasswordLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({
        password: newAdminPassword,
      });

      if (error) {
        setPasswordMessage({ type: 'error', text: passUi.error });
      } else {
        setPasswordMessage({ type: 'success', text: passUi.success });
        setNewAdminPassword('');
        setConfirmAdminPassword('');
      }
    } catch {
      setPasswordMessage({ type: 'error', text: passUi.error });
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleNameChange = (val: string) => {
    setFullName(val);
    if (!emailManuallyEdited) {
      setEmail(generateEmailFromName(val));
    }
  };

  const handleCreateWorker = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setCreatedCreds(null);

    startTransition(async () => {
      const res = await createWorkerAction({
        full_name: fullName,
        email,
        password,
        role,
        can_final_qc: role === 'embellisher' ? canFinalQc : false,
      });

      if (!res.success || !res.worker) {
        setErrorMsg(res.error || 'Error');
        return;
      }

      setMembers((prev) => [
        ...prev,
        {
          id: res.worker.id,
          full_name: res.worker.full_name,
          role: res.worker.role,
          can_final_qc: res.worker.can_final_qc,
          login_email: res.worker.email,
          login_password: res.worker.password,
        },
      ]);

      setCreatedCreds({
        full_name: res.worker.full_name,
        email: res.worker.email,
        password: res.worker.password,
      });

      setFullName('');
      setEmail('');
      setEmailManuallyEdited(false);
      setPassword('');
      setRole('tailor');
      setCanFinalQc(false);
    });
  };

  const handleCopyCreds = async () => {
    if (!createdCreds) return;
    const text = `${createdCreds.full_name}\n${t.admin.team.emailShort} ${createdCreds.email}\n${t.admin.team.passShort} ${createdCreds.password}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyMemberCreds = async (member: TeamMember) => {
    if (!member.login_email) return;
    const text = `${member.full_name || t.admin.team.unnamed}\n${t.admin.team.emailShort} ${member.login_email}\n${t.admin.team.passShort} ${member.login_password || '—'}`;
    await navigator.clipboard.writeText(text);
    setCopiedMemberId(member.id);
    setTimeout(() => setCopiedMemberId(null), 2000);
  };

  const handleToggleQc = (member: TeamMember) => {
    setErrorMsg(null);
    const nextVal = !member.can_final_qc;

    startTransition(async () => {
      const res = await toggleEmbellisherQcAction({
        userId: member.id,
        canFinalQc: nextVal,
      });

      if (!res.success) {
        setErrorMsg(res.error || 'Error');
        return;
      }

      setMembers((prev) =>
        prev.map((m) =>
          m.id === member.id ? { ...m, can_final_qc: nextVal } : m
        )
      );
    });
  };

  const handleDeleteWorker = (userId: string) => {
    setErrorMsg(null);

    startTransition(async () => {
      const res = await deleteWorkerAction({ userId });

      if (!res.success) {
        setErrorMsg(res.error || 'Error');
        return;
      }

      setMembers((prev) => prev.filter((m) => m.id !== userId));
      setConfirmDeleteId(null);
    });
  };

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'stats', label: t.admin.tabs.stats, icon: <BarChart3 className="w-5 h-5 shrink-0" /> },
    { id: 'team', label: t.admin.tabs.team, icon: <Users className="w-5 h-5 shrink-0" /> },
    { id: 'subscription', label: t.admin.tabs.subscription, icon: <CreditCard className="w-5 h-5 shrink-0" /> },
    { id: 'branding', label: t.admin.tabs.branding, icon: <Palette className="w-5 h-5 shrink-0" /> },
  ];

  const currentTabLabel =
    navItems.find((item) => item.id === activeTab)?.label || t.admin.panelTitle;

  return (
    <div className="fixed inset-0 z-40 w-screen h-screen bg-[#FEFAF3] flex flex-col md:flex-row overflow-hidden">
      {/* Mobile Header */}
      <header className="md:hidden shrink-0 flex items-center justify-between border-b border-[#B8CFB3] bg-white px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open menu"
            className="rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] p-2 text-[#1A1B1E]"
          >
            <PanelRightOpen className="w-5 h-5" />
          </button>
          <span className="font-black text-base text-[#1A1B1E]">
            {currentTabLabel}
          </span>
        </div>

        <Link
          href="/workspace"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#84A282] px-3 py-1.5 text-xs font-bold text-white"
        >
          <ArrowRight className="w-3.5 h-3.5" />
          {t.admin.backToSite}
        </Link>
      </header>

      {/* Mobile Drawer */}
      {mobileDrawerOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileDrawerOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[80vw] h-full bg-white border-e border-[#B8CFB3] flex flex-col justify-between p-4 shadow-xl">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#B8CFB3]/50 pb-3">
                <div>
                  <p className="font-black text-[#1A1B1E] text-base">{t.admin.panelTitle}</p>
                  <p className="text-xs text-[#1A1B1E]/60 truncate max-w-[180px]">
                    {factory.name || t.admin.factoryFallback}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="rounded-xl p-1.5 text-[#1A1B1E]/70 hover:bg-[#FEFAF3]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1.5">
                {navItems.map((item) => {
                  const isSelected = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileDrawerOpen(false);
                      }}
                      className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-bold transition ${
                        isSelected
                          ? 'bg-[#84A282] text-white'
                          : 'text-[#1A1B1E] hover:bg-[#FEFAF3]'
                      }`}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2">
              <a
                href="/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-[#B8CFB3] bg-[#F6E2E9]/50 px-4 py-2.5 text-sm font-bold text-[#1A1B1E] hover:bg-[#F6E2E9] transition"
              >
                <Headphones className="w-4 h-4 text-[#84A282]" />
                {t.admin.support}
              </a>
              <Link
                href="/workspace"
                className="flex items-center justify-center gap-2 rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-4 py-3 text-sm font-bold text-[#1A1B1E] hover:border-[#84A282] transition"
              >
                <ArrowRight className="w-4 h-4 text-[#84A282]" />
                {t.admin.backToSite}
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:flex h-full shrink-0 flex-col justify-between border-e border-[#B8CFB3] bg-white transition-all duration-200 ${
          sidebarOpen ? 'w-64 p-4' : 'w-20 p-3 items-center'
        }`}
      >
        <div className="space-y-5 w-full">
          <div
            className={`flex items-center ${
              sidebarOpen ? 'justify-between' : 'justify-center'
            } border-b border-[#B8CFB3]/50 pb-3`}
          >
            {sidebarOpen && (
              <div className="min-w-0">
                <p className="font-black text-[#1A1B1E] text-base truncate">
                  {t.admin.panelTitle}
                </p>
                <p className="text-xs text-[#1A1B1E]/60 truncate">
                  {factory.name || t.admin.factoryFallback}
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="rounded-xl p-2 text-[#1A1B1E] hover:bg-[#FEFAF3] transition"
            >
              {sidebarOpen ? (
                <PanelRightClose className="w-5 h-5" />
              ) : (
                <PanelRightOpen className="w-5 h-5" />
              )}
            </button>
          </div>

          <nav className="flex flex-col gap-1.5 w-full">
            {navItems.map((item) => {
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={!sidebarOpen ? item.label : undefined}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 rounded-xl py-3 text-sm font-bold transition ${
                    sidebarOpen ? 'px-3.5 justify-start' : 'px-0 justify-center'
                  } ${
                    isSelected
                      ? 'bg-[#84A282] text-white'
                      : 'text-[#1A1B1E] hover:bg-[#FEFAF3]'
                  }`}
                >
                  {item.icon}
                  {sidebarOpen && <span className="truncate">{item.label}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="w-full space-y-2">
          <a
            href="/contact"
            target="_blank"
            rel="noopener noreferrer"
            title={!sidebarOpen ? t.admin.support : undefined}
            className={`w-full flex items-center gap-2.5 rounded-xl border border-[#B8CFB3] bg-[#F6E2E9]/50 py-2.5 text-sm font-bold text-[#1A1B1E] hover:bg-[#F6E2E9] transition ${
              sidebarOpen ? 'px-3.5 justify-center' : 'px-0 justify-center'
            }`}
          >
            <Headphones className="w-5 h-5 text-[#84A282] shrink-0" />
            {sidebarOpen && <span>{t.admin.support}</span>}
          </a>

          <Link
            href="/workspace"
            title={!sidebarOpen ? t.admin.backToSite : undefined}
            className={`w-full flex items-center gap-2.5 rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] py-3 text-sm font-bold text-[#1A1B1E] hover:border-[#84A282] transition ${
              sidebarOpen ? 'px-3.5 justify-center' : 'px-0 justify-center'
            }`}
          >
            <ArrowRight className="w-5 h-5 text-[#84A282] shrink-0" />
            {sidebarOpen && <span>{t.admin.backToSite}</span>}
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 h-full overflow-y-auto p-4 sm:p-6 lg:p-8">
        <div className="max-w-5xl mx-auto space-y-6 pb-10">
          {platformNotifications.length > 0 && (
            <PlatformNotificationsBanner messages={platformNotifications} />
          )}

          <div className="hidden md:flex items-center justify-between gap-4">
            <h1 className="text-2xl font-black text-[#1A1B1E]">
              {currentTabLabel}
            </h1>
          </div>

          {/* 1. STATS TAB */}
          {activeTab === 'stats' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold text-[#1A1B1E]">
                  <Calendar className="w-4 h-4 text-[#84A282]" />
                  <span>{t.admin.periodLabel}</span>
                </div>
                <select
                  value={selectedMonth}
                  onChange={(e) => setSelectedMonth(e.target.value)}
                  className="rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3.5 py-2 text-sm font-bold text-[#1A1B1E] focus:outline-none focus:ring-2 focus:ring-[#84A282]"
                >
                  <option value="all">{t.admin.allMonths}</option>
                  {monthOptions.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5">
                <div className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm">
                  <span className="text-xs font-bold text-[#1A1B1E]/60 block mb-1">
                    {t.admin.statsCards.totalInPeriod}
                  </span>
                  <span className="text-3xl font-black text-[#84A282]">
                    {stats.totalInPeriod}
                  </span>
                </div>

                <div className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm">
                  <span className="text-xs font-bold text-[#1A1B1E]/60 block mb-1">
                    {t.admin.statsCards.deliveredInPeriod}
                  </span>
                  <span className="text-3xl font-black text-[#1A1B1E]">
                    {stats.deliveredInPeriod}
                  </span>
                </div>

                <div className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm">
                  <span className="text-xs font-bold text-[#1A1B1E]/60 block mb-1">
                    {t.admin.statsCards.inProgress}
                  </span>
                  <span className="text-3xl font-black text-[#1A1B1E]">
                    {stats.inProgressInPeriod}
                  </span>
                </div>

                <div className="rounded-2xl border border-[#B8CFB3] bg-[#F6E2E9]/50 p-4 shadow-sm">
                  <span className="text-xs font-bold text-[#1A1B1E]/70 block mb-1">
                    {t.admin.statsCards.rework}
                  </span>
                  <span className="text-3xl font-black text-[#1A1B1E]">
                    {stats.inFittingRework}
                  </span>
                </div>

                <div className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm">
                  <span className="text-xs font-bold text-[#1A1B1E]/60 block mb-1">
                    {t.admin.statsCards.ready}
                  </span>
                  <span className="text-3xl font-black text-[#84A282]">
                    {stats.readyForDelivery}
                  </span>
                </div>

                <div className="rounded-2xl border border-[#B8CFB3] bg-[#FEFAF3] p-4 shadow-sm">
                  <span className="text-xs font-bold text-[#1A1B1E]/60 block mb-1">
                    {t.admin.statsCards.allTime}
                  </span>
                  <span className="text-3xl font-black text-[#1A1B1E]">
                    {stats.allTimeTotal}
                  </span>
                </div>
              </div>

              <section className="rounded-2xl border border-[#B8CFB3] bg-white p-5 shadow-sm space-y-4">
                <h2 className="text-base font-bold text-[#1A1B1E]">
                  {t.admin.stagesTitle}
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="rounded-xl bg-[#FEFAF3] border border-[#B8CFB3]/60 p-3">
                    <span className="text-xs text-[#1A1B1E]/60 block">{t.admin.stages.pending}</span>
                    <span className="text-xl font-black text-[#1A1B1E]">{stats.byStage.pending}</span>
                  </div>
                  <div className="rounded-xl bg-[#FEFAF3] border border-[#B8CFB3]/60 p-3">
                    <span className="text-xs text-[#1A1B1E]/60 block">{t.admin.stages.cutting}</span>
                    <span className="text-xl font-black text-[#1A1B1E]">{stats.byStage.cutting}</span>
                  </div>
                  <div className="rounded-xl bg-[#FEFAF3] border border-[#B8CFB3]/60 p-3">
                    <span className="text-xs text-[#1A1B1E]/60 block">{t.admin.stages.sewing}</span>
                    <span className="text-xl font-black text-[#1A1B1E]">{stats.byStage.sewing}</span>
                  </div>
                  <div className="rounded-xl bg-[#FEFAF3] border border-[#B8CFB3]/60 p-3">
                    <span className="text-xs text-[#1A1B1E]/60 block">{t.admin.stages.embellishment}</span>
                    <span className="text-xl font-black text-[#1A1B1E]">{stats.byStage.embellishment}</span>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* 2. TEAM TAB */}
          {activeTab === 'team' && (
            <div className="space-y-6">
              <section className="rounded-2xl border border-[#B8CFB3] bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5">
                  <UserPlus className="w-5 h-5 text-[#84A282]" />
                  <h2 className="text-lg font-bold text-[#1A1B1E]">
                    {t.admin.team.addTitle}
                  </h2>
                </div>

                {errorMsg && (
                  <div className="rounded-xl bg-[#F6E2E9] px-4 py-3 text-sm font-bold text-[#1A1B1E]">
                    {errorMsg}
                  </div>
                )}

                {createdCreds && (
                  <div className="rounded-xl border border-[#84A282] bg-[#FEFAF3] p-4 space-y-2.5">
                    <p className="text-sm font-bold text-[#84A282]">
                      {t.admin.team.createdMsg(createdCreds.full_name)}
                    </p>
                    <div className="text-sm text-[#1A1B1E] space-y-1 font-mono bg-white rounded-lg p-3 border border-[#B8CFB3]/60">
                      <div>{t.admin.team.emailShort} {createdCreds.email}</div>
                      <div>{t.admin.team.passShort} {createdCreds.password}</div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCreds}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#84A282] px-4 py-2 text-xs font-bold text-white hover:opacity-90 transition"
                    >
                      {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      {copied ? t.admin.team.copied : t.admin.team.copyFull}
                    </button>
                  </div>
                )}

                <form onSubmit={handleCreateWorker} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#1A1B1E]">
                        {t.admin.team.fullName}
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => handleNameChange(e.target.value)}
                        placeholder={t.admin.team.fullNamePlaceholder}
                        className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3.5 py-2.5 text-base text-[#1A1B1E] focus:outline-none focus:ring-2 focus:ring-[#84A282]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#1A1B1E]">
                        {t.admin.team.roleLabel}
                      </label>
                      <select
                        value={role}
                        onChange={(e) => {
                          const nextRole = e.target.value as WorkerRole;
                          setRole(nextRole);
                          if (nextRole !== 'embellisher') setCanFinalQc(false);
                        }}
                        className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3.5 py-2.5 text-base text-[#1A1B1E] focus:outline-none focus:ring-2 focus:ring-[#84A282]"
                      >
                        {WORKER_ROLES.map((r) => (
                          <option key={r.value} value={r.value}>
                            {getRoleLabel(r.value)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#1A1B1E] flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#84A282]" />
                        {t.admin.team.emailLabel}
                      </label>
                      <input
                        type="email"
                        required
                        dir="ltr"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setEmailManuallyEdited(true);
                        }}
                        placeholder="worker@atelier.os"
                        className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3.5 py-2.5 text-base text-[#1A1B1E] text-left focus:outline-none focus:ring-2 focus:ring-[#84A282]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#1A1B1E] flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-[#84A282]" />
                        {t.admin.team.passwordLabel}
                      </label>
                      <input
                        type="text"
                        required
                        minLength={8}
                        dir="ltr"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="12345678"
                        className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3.5 py-2.5 text-base text-[#1A1B1E] text-left focus:outline-none focus:ring-2 focus:ring-[#84A282]"
                      />
                    </div>
                  </div>

                  {role === 'embellisher' && (
                    <label className="flex items-center gap-2.5 rounded-xl bg-[#FEFAF3] border border-[#B8CFB3] p-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={canFinalQc}
                        onChange={(e) => setCanFinalQc(e.target.checked)}
                        className="w-4 h-4 accent-[#84A282]"
                      />
                      <span className="text-sm font-bold text-[#1A1B1E]">
                        {t.admin.team.qcCheckbox}
                      </span>
                    </label>
                  )}

                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full sm:w-auto rounded-xl bg-[#84A282] px-6 py-2.5 text-sm font-bold text-white hover:opacity-90 disabled:opacity-50 transition"
                  >
                    {isPending ? t.admin.team.creating : t.admin.team.addBtn}
                  </button>
                </form>
              </section>

              <section className="rounded-2xl border border-[#B8CFB3] bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5">
                  <Users className="w-5 h-5 text-[#84A282]" />
                  <h2 className="text-lg font-bold text-[#1A1B1E]">
                    {t.admin.team.listTitle} ({members.length})
                  </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
                  {members.map((member) => {
                    const isMe = member.id === currentAdminId;
                    const isEmbellisher = member.role === 'embellisher';

                    return (
                      <div
                        key={member.id}
                        className="rounded-2xl border border-[#B8CFB3]/80 bg-[#FEFAF3]/60 p-4 flex flex-col justify-between gap-3.5"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-base font-black text-[#1A1B1E] break-words">
                              {member.full_name || t.admin.team.unnamed}
                            </h3>
                            <span className="shrink-0 rounded-full bg-white border border-[#B8CFB3] px-2.5 py-0.5 text-xs font-bold text-[#1A1B1E]">
                              {getRoleLabel(member.role)}
                            </span>
                          </div>

                          {isEmbellisher && member.can_final_qc && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#84A282]/15 px-2.5 py-0.5 text-xs font-bold text-[#84A282]">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              {t.admin.team.qcBadge}
                            </span>
                          )}
                        </div>

                        {!isMe && (member.login_email || member.login_password) && (
                          <div className="rounded-xl bg-white border border-[#B8CFB3]/60 p-3 space-y-1.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[#1A1B1E]/60 font-bold">{t.admin.team.emailShort}</span>
                              <span dir="ltr" className="font-mono font-bold text-[#1A1B1E] truncate">
                                {member.login_email || '—'}
                              </span>
                            </div>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[#1A1B1E]/60 font-bold">{t.admin.team.passShort}</span>
                              <span dir="ltr" className="font-mono font-bold text-[#1A1B1E]">
                                {member.login_password || '—'}
                              </span>
                            </div>
                          </div>
                        )}

                        {!isMe && (
                          <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#B8CFB3]/40">
                            {member.login_email && (
                              <button
                                type="button"
                                onClick={() => handleCopyMemberCreds(member)}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-white px-3 py-1.5 text-xs font-bold text-[#1A1B1E] hover:border-[#84A282] transition"
                              >
                                {copiedMemberId === member.id ? (
                                  <Check className="w-3.5 h-3.5 text-[#84A282]" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5 text-[#84A282]" />
                                )}
                                {copiedMemberId === member.id ? t.admin.team.copied : t.admin.team.copyLogin}
                              </button>
                            )}

                            {isEmbellisher && (
                              <button
                                type="button"
                                disabled={isPending}
                                onClick={() => handleToggleQc(member)}
                                className={`rounded-xl px-3 py-1.5 text-xs font-bold border transition ${
                                  member.can_final_qc
                                    ? 'bg-[#84A282] text-white border-[#84A282]'
                                    : 'bg-white text-[#1A1B1E] border-[#B8CFB3] hover:border-[#84A282]'
                                }`}
                              >
                                {member.can_final_qc ? t.admin.team.revokeQc : t.admin.team.grantQc}
                              </button>
                            )}

                            {confirmDeleteId === member.id ? (
                              <div className="flex items-center gap-1.5 ms-auto">
                                <button
                                  type="button"
                                  disabled={isPending}
                                  onClick={() => handleDeleteWorker(member.id)}
                                  className="rounded-xl bg-[#1A1B1E] px-3 py-1.5 text-xs font-bold text-white"
                                >
                                  {t.common.confirmDelete}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="rounded-xl border border-[#B8CFB3] bg-white px-3 py-1.5 text-xs font-bold text-[#1A1B1E]"
                                >
                                  {t.common.cancel}
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(member.id)}
                                className="ms-auto inline-flex items-center gap-1 rounded-xl border border-[#B8CFB3] bg-white px-3 py-1.5 text-xs font-bold text-[#1A1B1E]/70 hover:bg-[#F6E2E9] hover:text-[#1A1B1E] transition"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                {t.common.delete}
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          )}

          {/* 3. SUBSCRIPTION TAB */}
          {activeTab === 'subscription' && (
            <div className="space-y-5">
              <section className="rounded-2xl border border-[#B8CFB3] bg-white p-6 shadow-sm space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#B8CFB3]/50 pb-4">
                  <div>
                    <span className="text-xs font-bold text-[#84A282] block mb-1">
                      {t.admin.sub.currentPlan}
                    </span>
                    <h2 className="text-xl font-black text-[#1A1B1E]">
                      {isActive ? t.admin.sub.proPlan : t.admin.sub.trialPlan}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold ${
                        isActive
                          ? 'bg-[#84A282]/15 text-[#84A282]'
                          : 'bg-[#F6E2E9] text-[#1A1B1E]'
                      }`}
                    >
                      {isActive ? t.admin.sub.activeBadge : t.admin.sub.trialBadge}
                    </span>
                    {paymentUrl ? (
                      <a
                        href={paymentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl bg-[#84A282] px-4 py-2 text-xs font-bold text-white hover:opacity-90 transition"
                      >
                        {isActive ? t.admin.sub.manageBtn : t.admin.sub.upgradeBtn}
                      </a>
                    ) : (
                      <Link
                        href="/pricing"
                        className="rounded-xl bg-[#84A282] px-4 py-2 text-xs font-bold text-white hover:opacity-90 transition"
                      >
                        {isActive ? t.admin.sub.manageBtn : t.admin.sub.upgradeBtn}
                      </Link>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div className="rounded-xl bg-[#FEFAF3] border border-[#B8CFB3]/60 p-3.5">
                    <span className="text-[#1A1B1E]/60 block text-xs mb-1">
                      {t.admin.sub.startDate}
                    </span>
                    <span className="font-bold text-[#1A1B1E] text-base">
                      {formatDateLatin(factory.created_at)}
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#FEFAF3] border border-[#B8CFB3]/60 p-3.5">
                    <span className="text-[#1A1B1E]/60 block text-xs mb-1">
                      {t.admin.sub.endDate}
                    </span>
                    <span className="font-bold text-[#1A1B1E] text-base">
                      {formatDateLatin(factory.trial_ends_at)}
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#FEFAF3] border border-[#B8CFB3]/60 p-3.5">
                    <span className="text-[#1A1B1E]/60 block text-xs mb-1">
                      {t.admin.sub.remaining}
                    </span>
                    <span className="font-bold text-[#84A282] text-base">
                      {daysLeft === null
                        ? '—'
                        : daysLeft > 0
                        ? `${daysLeft} ${t.admin.sub.dayUnit}`
                        : t.admin.sub.expired}
                    </span>
                  </div>
                </div>

                {showExpiryWarning && daysLeft !== null && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[#F6E2E9] p-3.5">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#1A1B1E]">
                      <AlertTriangle className="w-4 h-4 shrink-0" />
                      <span>{t.admin.sub.expiryWarn(daysLeft)}</span>
                    </div>
                    {paymentUrl ? (
                      <a
                        href={paymentUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 inline-flex items-center justify-center rounded-xl bg-[#84A282] px-4 py-2 text-xs font-bold text-white hover:opacity-90 transition"
                      >
                        {t.admin.sub.renewNow}
                      </a>
                    ) : (
                      <Link
                        href="/pricing"
                        className="shrink-0 inline-flex items-center justify-center rounded-xl bg-[#84A282] px-4 py-2 text-xs font-bold text-white hover:opacity-90 transition"
                      >
                        {t.admin.sub.renewNow}
                      </Link>
                    )}
                  </div>
                )}
              </section>

              <section className="rounded-2xl border border-[#B8CFB3] bg-white p-6 shadow-sm space-y-4">
                <h3 className="text-base font-black text-[#1A1B1E]">
                  {t.admin.sub.featuresTitle}
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {t.admin.sub.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#1A1B1E]/85"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#84A282] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="rounded-2xl border border-[#B8CFB3] bg-white p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <History className="w-5 h-5 text-[#84A282]" />
                    <h3 className="text-base font-black text-[#1A1B1E]">
                      {t.admin.sub.historyTitle}
                    </h3>
                  </div>
                  <span className="rounded-full bg-[#FEFAF3] border border-[#B8CFB3] px-3 py-1 text-xs font-bold text-[#1A1B1E]">
                    {t.admin.sub.subCount}
                  </span>
                </div>

                <div className="rounded-xl border border-[#B8CFB3]/60 overflow-hidden">
                  <div className="grid grid-cols-3 bg-[#FEFAF3] px-4 py-2.5 text-xs font-bold text-[#1A1B1E]/70">
                    <span>{t.admin.sub.colPlan}</span>
                    <span>{t.admin.sub.colDate}</span>
                    <span>{t.admin.sub.colStatus}</span>
                  </div>
                  <div className="grid grid-cols-3 px-4 py-3 text-sm font-bold text-[#1A1B1E] border-t border-[#B8CFB3]/40">
                    <span>{isActive ? t.admin.sub.proShort : t.admin.sub.trialShort}</span>
                    <span>{formatDateLatin(factory.created_at)}</span>
                    <span className="text-[#84A282]">
                      {isActive ? t.admin.sub.statusActive : t.admin.sub.statusTrial}
                    </span>
                  </div>
                </div>
              </section>
            </div>
          )}

          {/* 4. BRANDING, LANGUAGE & PASSWORD TAB */}
          {activeTab === 'branding' && (
            <div className="space-y-6">
              <section className="rounded-2xl border border-[#B8CFB3] bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5">
                  <Globe className="w-5 h-5 text-[#84A282]" />
                  <div>
                    <h2 className="text-lg font-bold text-[#1A1B1E]">
                      {t.admin.languageSectionTitle}
                    </h2>
                    <p className="text-xs text-[#1A1B1E]/65">
                      {t.admin.languageSectionDesc}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const active = selectedLang === opt.code;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        disabled={isPending}
                        onClick={() => handleSaveLanguage(opt.code)}
                        className={`rounded-xl border p-3.5 text-start transition ${
                          active
                            ? 'border-[#84A282] bg-[#84A282]/10'
                            : 'border-[#B8CFB3] bg-[#FEFAF3]/60 hover:border-[#84A282]'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-black text-[#1A1B1E]">
                            {opt.label}
                          </span>
                          {active && <Check className="w-4 h-4 text-[#84A282]" />}
                        </div>
                        <span className="text-xs text-[#1A1B1E]/60 block mt-0.5">
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {langStatus && (
                  <p className="text-xs font-bold text-[#84A282]">{langStatus}</p>
                )}
              </section>

              {/* قسم تعيين / تغيير كلمة مرور المدير */}
              <section className="rounded-2xl border border-[#B8CFB3] bg-white p-5 shadow-sm space-y-4">
                <div className="flex items-center gap-2.5">
                  <KeyRound className="w-5 h-5 text-[#84A282]" />
                  <div>
                    <h2 className="text-lg font-bold text-[#1A1B1E]">
                      {passUi.title}
                    </h2>
                    <p className="text-xs text-[#1A1B1E]/65">
                      {passUi.desc}
                    </p>
                  </div>
                </div>

                {passwordMessage && (
                  <div
                    className={`rounded-xl px-4 py-3 text-sm font-bold ${
                      passwordMessage.type === 'success'
                        ? 'bg-[#84A282]/15 text-[#1A1B1E]'
                        : 'bg-[#F6E2E9] text-[#1A1B1E]'
                    }`}
                  >
                    {passwordMessage.text}
                  </div>
                )}

                <form onSubmit={handleUpdateAdminPassword} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#1A1B1E]">
                        {passUi.newPass}
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        dir="ltr"
                        value={newAdminPassword}
                        onChange={(e) => setNewAdminPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3.5 py-2.5 text-base text-[#1A1B1E] text-left focus:outline-none focus:ring-2 focus:ring-[#84A282]"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#1A1B1E]">
                        {passUi.confirmPass}
                      </label>
                      <input
                        type="password"
                        required
                        minLength={8}
                        dir="ltr"
                        value={confirmAdminPassword}
                        onChange={(e) => setConfirmAdminPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] px-3.5 py-2.5 text-base text-[#1A1B1E] text-left focus:outline-none focus:ring-2 focus:ring-[#84A282]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={passwordLoading}
                    className="w-full sm:w-auto rounded-xl bg-[#84A282] px-6 py-2.5 text-sm font-bold text-white hover:opacity-90 disabled:opacity-50 transition"
                  >
                    {passwordLoading ? passUi.saving : passUi.saveBtn}
                  </button>
                </form>
              </section>

              <BrandingSettingsForm
                factory={{
                  id: factory.id,
                  name: factory.name,
                  logo_url: factory.logo_url,
                  brand_primary_color: factory.brand_primary_color,
                  brand_bg_color: factory.brand_bg_color,
                  brand_bg_image_url: factory.brand_bg_image_url,
                }}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}