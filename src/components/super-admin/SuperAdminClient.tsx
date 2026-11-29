'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import {
  Building2,
  DollarSign,
  CheckCircle2,
  XCircle,
  Clock,
  Search,
  Shield,
  Inbox,
  Send,
  LogOut,
  Home,
  Trash2,
  MessageCircle,
  Mail,
  Loader2,
  Megaphone,
  Check,
} from 'lucide-react';
import {
  extendFactorySubscriptionAction,
  suspendFactorySubscriptionAction,
  deleteFactoryAction,
  markSupportMessageResolvedAction,
  sendPlatformMessageAction,
  superAdminLogoutAction,
} from '@/app/super-admin/actions';

export interface FactorySummary {
  id: string;
  name: string;
  phone: string | null;
  ownerEmail: string | null;
  subscription_status: string | null;
  trial_ends_at: string | null;
  created_at: string;
}

export interface SupportMessageItem {
  id: string;
  name: string;
  factory_name: string | null;
  email: string;
  phone: string;
  message: string;
  is_registered_client: boolean;
  status: 'new' | 'resolved';
  created_at: string;
}

export interface SentPlatformMessage {
  id: string;
  factory_id: string | null;
  factoryName: string;
  title: string;
  body: string;
  is_read: boolean;
  created_at: string;
}

interface SuperAdminClientProps {
  factories: FactorySummary[];
  supportMessages: SupportMessageItem[];
  sentMessages: SentPlatformMessage[];
  adminEmail: string;
}

type ActiveTab = 'factories' | 'inbox' | 'broadcast';
type FactoryFilter = 'all' | 'active' | 'trial' | 'expired';

function formatWaLink(phone: string) {
  const digits = phone.replace(/\D/g, '');
  return `https://wa.me/${digits.startsWith('00') ? digits.slice(2) : digits}`;
}

export default function SuperAdminClient({
  factories,
  supportMessages,
  sentMessages,
  adminEmail,
}: SuperAdminClientProps) {
  const [activeTab, setActiveTab] = useState<ActiveTab>('factories');
  const [filter, setFilter] = useState<FactoryFilter>('all');
  const [search, setSearch] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const [targetFactoryId, setTargetFactoryId] = useState<string>('ALL');
  const [msgTitle, setMsgTitle] = useState('');
  const [msgBody, setMsgBody] = useState('');

  const now = new Date();

  const getFactoryCategory = (f: FactorySummary): 'active' | 'trial' | 'expired' => {
    if (f.subscription_status === 'active') return 'active';
    if (f.subscription_status === 'trial' && f.trial_ends_at && new Date(f.trial_ends_at) > now) {
      return 'trial';
    }
    return 'expired';
  };

  const paidCount = factories.filter((f) => getFactoryCategory(f) === 'active').length;
  const trialCount = factories.filter((f) => getFactoryCategory(f) === 'trial').length;
  const expiredCount = factories.filter((f) => getFactoryCategory(f) === 'expired').length;
  const mrr = paidCount * 100;
  const unreadSupportCount = supportMessages.filter((m) => m.status === 'new').length;

  const filteredFactories = factories.filter((f) => {
    const cat = getFactoryCategory(f);
    if (filter !== 'all' && cat !== filter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      f.name.toLowerCase().includes(q) ||
      (f.phone && f.phone.toLowerCase().includes(q)) ||
      (f.ownerEmail && f.ownerEmail.toLowerCase().includes(q))
    );
  });

  const handleExtend = (factoryId: string, days: number) => {
    setFeedback(null);
    setBusyId(factoryId);
    startTransition(async () => {
      const res = await extendFactorySubscriptionAction(factoryId, days);
      setBusyId(null);
      setFeedback(res.success ? `تم تفعيل وتمديد الاشتراك بنجاح (+${days} يوماً).` : res.error || 'فشل التحديث.');
    });
  };

  const handleSuspend = (factoryId: string) => {
    setFeedback(null);
    setBusyId(factoryId);
    startTransition(async () => {
      const res = await suspendFactorySubscriptionAction(factoryId);
      setBusyId(null);
      setFeedback(res.success ? 'تم إيقاف اشتراك المصنع.' : res.error || 'فشل الإيقاف.');
    });
  };

  const handleDeleteFactory = (factoryId: string) => {
    setFeedback(null);
    setBusyId(factoryId);
    startTransition(async () => {
      const res = await deleteFactoryAction(factoryId);
      setBusyId(null);
      setConfirmDeleteId(null);
      setFeedback(res.success ? 'تم حذف المصنع بنجاح.' : res.error || 'فشل الحذف.');
    });
  };

  const handleToggleSupportStatus = (id: string, current: 'new' | 'resolved') => {
    setBusyId(id);
    startTransition(async () => {
      await markSupportMessageResolvedAction(id, current === 'new' ? 'resolved' : 'new');
      setBusyId(null);
    });
  };

  const handleSendPlatformMessage = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    startTransition(async () => {
      const res = await sendPlatformMessageAction(
        targetFactoryId === 'ALL' ? null : targetFactoryId,
        msgTitle,
        msgBody
      );
      if (res.success) {
        setMsgTitle('');
        setMsgBody('');
        setFeedback('تم إرسال الإشعار بنجاح وسيظهر في لوحة تحكم المصنع.');
      } else {
        setFeedback(res.error || 'تعذر إرسال الإشعار.');
      }
    });
  };

  const openDirectMessageFor = (factoryId: string) => {
    setTargetFactoryId(factoryId);
    setActiveTab('broadcast');
    setFeedback(null);
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#FEFAF3] text-[#1A1B1E] flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="w-full lg:w-64 bg-white border-b lg:border-b-0 lg:border-l border-[#B8CFB3] p-4 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-[#B8CFB3]/60">
            <div className="w-10 h-10 rounded-xl bg-[#84A282] text-[#FEFAF3] flex items-center justify-center shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base font-black text-[#1A1B1E] truncate">غرفة عمليات مَشغَل OS</h1>
              <p className="text-[11px] text-[#1A1B1E]/60 truncate">{adminEmail}</p>
            </div>
          </div>

          <nav className="flex lg:flex-col gap-2 overflow-x-auto pb-1 lg:pb-0">
            <button
              type="button"
              onClick={() => { setActiveTab('factories'); setFeedback(null); }}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap ${
                activeTab === 'factories'
                  ? 'bg-[#84A282] text-[#FEFAF3]'
                  : 'text-[#1A1B1E]/80 hover:bg-[#FEFAF3]'
              }`}
            >
              <Building2 className="w-4 h-4 shrink-0" />
              <span>المصانع والاشتراكات</span>
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('inbox'); setFeedback(null); }}
              className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap ${
                activeTab === 'inbox'
                  ? 'bg-[#84A282] text-[#FEFAF3]'
                  : 'text-[#1A1B1E]/80 hover:bg-[#FEFAF3]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Inbox className="w-4 h-4 shrink-0" />
                <span>صندوق الدعم الفني</span>
              </span>
              {unreadSupportCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[11px] font-black bg-[#F6E2E9] text-[#1A1B1E]">
                  {unreadSupportCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => { setActiveTab('broadcast'); setFeedback(null); }}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-bold transition-colors whitespace-nowrap ${
                activeTab === 'broadcast'
                  ? 'bg-[#84A282] text-[#FEFAF3]'
                  : 'text-[#1A1B1E]/80 hover:bg-[#FEFAF3]'
              }`}
            >
              <Megaphone className="w-4 h-4 shrink-0" />
              <span>مراسلة المصانع</span>
            </button>
          </nav>
        </div>

        <div className="hidden lg:flex flex-col gap-2 pt-4 mt-6 border-t border-[#B8CFB3]/60">
          <Link
            href="/"
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-[#1A1B1E]/80 hover:bg-[#FEFAF3] transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>الموقع الرئيسي</span>
          </Link>
          <form action={superAdminLogoutAction}>
            <button
              type="submit"
              className="w-full flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold text-[#1A1B1E]/80 hover:bg-[#F6E2E9] transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>تسجيل الخروج</span>
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-7 max-w-6xl w-full mx-auto space-y-6">
        {feedback && (
          <div className="rounded-xl bg-[#F6E2E9] border border-[#84A282]/40 px-4 py-3 text-sm font-bold text-[#1A1B1E]">
            {feedback}
          </div>
        )}

        {/* TAB 1: FACTORIES & SUBSCRIPTIONS */}
        {activeTab === 'factories' && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-2xl border border-[#84A282] bg-white p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#1A1B1E]/70">الدخل الشهري (MRR)</span>
                  <DollarSign className="w-4 h-4 text-[#84A282]" />
                </div>
                <p className="text-2xl font-black text-[#84A282]">${mrr}</p>
              </div>

              <div className="rounded-2xl border border-[#B8CFB3] bg-white p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#1A1B1E]/70">مشتركون مدفوعون</span>
                  <CheckCircle2 className="w-4 h-4 text-[#84A282]" />
                </div>
                <p className="text-2xl font-black">{paidCount}</p>
              </div>

              <div className="rounded-2xl border border-[#B8CFB3] bg-white p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#1A1B1E]/70">في التجربة (48 ساعة)</span>
                  <Clock className="w-4 h-4 text-[#84A282]" />
                </div>
                <p className="text-2xl font-black">{trialCount}</p>
              </div>

              <div className="rounded-2xl border border-[#B8CFB3] bg-white p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-[#1A1B1E]/70">منتهي / موقوف</span>
                  <XCircle className="w-4 h-4 text-[#1A1B1E]/60" />
                </div>
                <p className="text-2xl font-black">{expiredCount}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { key: 'all', label: `الكل (${factories.length})` },
                    { key: 'active', label: `مشترك (${paidCount})` },
                    { key: 'trial', label: `تجربة (${trialCount})` },
                    { key: 'expired', label: `منتهي (${expiredCount})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                      filter === tab.key
                        ? 'bg-[#84A282] text-[#FEFAF3] border-[#84A282]'
                        : 'bg-white text-[#1A1B1E] border-[#B8CFB3] hover:bg-[#FEFAF3]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative sm:w-72">
                <Search className="w-4 h-4 text-[#1A1B1E]/50 absolute right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="بحث باسم المصنع أو الإيميل..."
                  className="w-full rounded-xl border border-[#B8CFB3] bg-white pr-10 pl-3 py-2 text-sm focus:outline-none focus:border-[#84A282]"
                />
              </div>
            </div>

            <div className="space-y-3">
              {filteredFactories.length === 0 ? (
                <div className="rounded-2xl border border-[#B8CFB3] bg-white p-8 text-center text-sm text-[#1A1B1E]/65">
                  لا توجد مصانع ضمن هذا التصنيف.
                </div>
              ) : (
                filteredFactories.map((factory) => {
                  const category = getFactoryCategory(factory);
                  const isBusy = isPending && busyId === factory.id;
                  const endDate = factory.trial_ends_at
                    ? new Date(factory.trial_ends_at).toLocaleDateString('en-GB')
                    : '-';

                  return (
                    <div
                      key={factory.id}
                      className="rounded-2xl border border-[#B8CFB3] bg-white p-5 space-y-4"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h2 className="text-lg font-black text-[#1A1B1E]">{factory.name}</h2>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                                category === 'active'
                                  ? 'bg-[#84A282]/15 text-[#84A282]'
                                  : category === 'trial'
                                  ? 'bg-[#FEFAF3] border border-[#B8CFB3] text-[#1A1B1E]'
                                  : 'bg-[#F6E2E9] text-[#1A1B1E]'
                              }`}
                            >
                              {category === 'active'
                                ? 'مشترك مدفوع'
                                : category === 'trial'
                                ? 'تجربة 48 ساعة'
                                : 'منتهي / موقوف'}
                            </span>
                          </div>

                          <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#1A1B1E]/70">
                            {factory.ownerEmail && (
                              <span className="inline-flex items-center gap-1">
                                <Mail className="w-3.5 h-3.5 text-[#84A282]" />
                                {factory.ownerEmail}
                              </span>
                            )}
                            <span>الهاتف: {factory.phone || 'غير مسجل'}</span>
                            <span className="inline-flex items-center gap-1">
                              <Clock className="w-3.5 h-3.5 text-[#84A282]" />
                              ينتهي في: {endDate}
                            </span>
                          </div>
                        </div>

                        {/* Contact & Direct Message */}
                        <div className="flex flex-wrap items-center gap-2">
                          {factory.phone && (
                            <a
                              href={formatWaLink(factory.phone)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-lg border border-[#B8CFB3] bg-[#FEFAF3] text-xs font-bold text-[#1A1B1E] hover:bg-[#84A282] hover:text-white transition-colors inline-flex items-center gap-1.5"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>واتساب</span>
                            </a>
                          )}
                          {factory.ownerEmail && (
                            <a
                              href={`mailto:${factory.ownerEmail}?subject=${encodeURIComponent(`بخصوص مصنع ${factory.name} - مَشغَل OS`)}`}
                              className="px-3 py-1.5 rounded-lg border border-[#B8CFB3] bg-[#FEFAF3] text-xs font-bold text-[#1A1B1E] hover:bg-[#84A282] hover:text-white transition-colors inline-flex items-center gap-1.5"
                            >
                              <Mail className="w-3.5 h-3.5" />
                              <span>إيميل</span>
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => openDirectMessageFor(factory.id)}
                            className="px-3 py-1.5 rounded-lg border border-[#B8CFB3] bg-white text-xs font-bold text-[#1A1B1E] hover:bg-[#F6E2E9]/50 transition-colors inline-flex items-center gap-1.5"
                          >
                            <Send className="w-3.5 h-3.5 text-[#84A282]" />
                            <span>إرسال إشعار</span>
                          </button>
                        </div>
                      </div>

                      {/* Subscription Controls */}
                      <div className="pt-3 border-t border-[#B8CFB3]/40 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleExtend(factory.id, 30)}
                            className="px-3.5 py-2 rounded-xl bg-[#84A282] text-[#FEFAF3] text-xs font-bold hover:bg-[#739171] disabled:opacity-50 transition-colors inline-flex items-center gap-1.5"
                          >
                            {isBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                            <span>تفعيل / تمديد +30 يوم</span>
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleExtend(factory.id, 7)}
                            className="px-3 py-2 rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] text-xs font-bold text-[#1A1B1E] hover:bg-[#B8CFB3]/30 disabled:opacity-50 transition-colors"
                          >
                            +7 أيام
                          </button>
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleSuspend(factory.id)}
                            className="px-3 py-2 rounded-xl border border-[#B8CFB3] bg-[#F6E2E9]/70 text-xs font-bold text-[#1A1B1E] hover:bg-[#F6E2E9] disabled:opacity-50 transition-colors"
                          >
                            إيقاف
                          </button>
                        </div>

                        {confirmDeleteId === factory.id ? (
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-[#1A1B1E]">تأكيد الحذف؟</span>
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => handleDeleteFactory(factory.id)}
                              className="px-3 py-1.5 rounded-lg bg-[#1A1B1E] text-white text-xs font-bold"
                            >
                              نعم، احذف
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-3 py-1.5 rounded-lg border border-[#B8CFB3] text-xs font-bold"
                            >
                              إلغاء
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(factory.id)}
                            className="p-2 rounded-lg text-[#1A1B1E]/50 hover:text-[#1A1B1E] hover:bg-[#F6E2E9]/60 transition-colors"
                            title="حذف المصنع"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </>
        )}

        {/* TAB 2: SUPPORT INBOX */}
        {activeTab === 'inbox' && (
          <div className="space-y-4">
            <h2 className="text-xl font-black text-[#1A1B1E]">صندوق رسائل الدعم الفني</h2>
            {supportMessages.length === 0 ? (
              <div className="rounded-2xl border border-[#B8CFB3] bg-white p-10 text-center text-sm text-[#1A1B1E]/65">
                لا توجد رسائل واردة بعد.
              </div>
            ) : (
              supportMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`rounded-2xl border p-5 space-y-3 ${
                    msg.status === 'new'
                      ? 'border-[#84A282] bg-white'
                      : 'border-[#B8CFB3]/60 bg-white/70 opacity-80'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-black text-[#1A1B1E]">{msg.name}</h3>
                      {msg.factory_name && (
                        <span className="text-xs font-bold text-[#84A282]">
                          ({msg.factory_name})
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          msg.is_registered_client
                            ? 'bg-[#84A282]/15 text-[#84A282]'
                            : 'bg-[#F6E2E9] text-[#1A1B1E]'
                        }`}
                      >
                        {msg.is_registered_client ? 'عميل مسجل' : 'زائر جديد'}
                      </span>
                    </div>
                    <span className="text-xs text-[#1A1B1E]/55">
                      {new Date(msg.created_at).toLocaleDateString('en-GB')}
                    </span>
                  </div>

                  <p className="text-sm text-[#1A1B1E]/85 leading-relaxed whitespace-pre-line bg-[#FEFAF3] rounded-xl p-3.5 border border-[#B8CFB3]/50">
                    {msg.message}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#1A1B1E]/70">
                      <span>{msg.email}</span>
                      <span>•</span>
                      <span dir="ltr">{msg.phone}</span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={formatWaLink(msg.phone)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3.5 py-1.5 rounded-lg bg-[#84A282] text-white text-xs font-bold hover:bg-[#739171] inline-flex items-center gap-1.5"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>رد عبر واتساب</span>
                      </a>
                      <a
                        href={`mailto:${msg.email}?subject=${encodeURIComponent('رد على رسالتك - الدعم الفني مَشغَل OS')}`}
                        className="px-3.5 py-1.5 rounded-lg border border-[#B8CFB3] bg-[#FEFAF3] text-[#1A1B1E] text-xs font-bold hover:bg-[#84A282] hover:text-white transition-colors inline-flex items-center gap-1.5"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>رد عبر الإيميل</span>
                      </a>
                      <button
                        type="button"
                        disabled={isPending && busyId === msg.id}
                        onClick={() => handleToggleSupportStatus(msg.id, msg.status)}
                        className="px-3.5 py-1.5 rounded-lg border border-[#B8CFB3] bg-white text-xs font-bold text-[#1A1B1E] hover:bg-[#FEFAF3] inline-flex items-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5 text-[#84A282]" />
                        <span>{msg.status === 'new' ? 'تحديد كتم الحل' : 'إعادة كجديدة'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: BROADCAST / DIRECT MESSAGE TO FACTORIES */}
        {activeTab === 'broadcast' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#B8CFB3] bg-white p-6 space-y-4">
              <h2 className="text-xl font-black text-[#1A1B1E]">إرسال إشعار أو رسالة للمصانع</h2>
              <p className="text-xs text-[#1A1B1E]/70">
                تظهر الرسالة لصاحب المصنع (الأدمن فقط) داخل مساحة عمله فور فتحها.
              </p>

              <form onSubmit={handleSendPlatformMessage} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#1A1B1E]">المستلم</label>
                  <select
                    value={targetFactoryId}
                    onChange={(e) => setTargetFactoryId(e.target.value)}
                    className="rounded-xl border border-[#B8CFB3] bg-[#FEFAF3]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#84A282]"
                  >
                    <option value="ALL">جميع المصانع المسجلة (إشعار عام)</option>
                    {factories.map((f) => (
                      <option key={f.id} value={f.id}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#1A1B1E]">عنوان الإشعار</label>
                  <input
                    type="text"
                    required
                    value={msgTitle}
                    onChange={(e) => setMsgTitle(e.target.value)}
                    placeholder="مثال: تحديث جديد في المنصة / تذكير بتجديد الاشتراك"
                    className="rounded-xl border border-[#B8CFB3] bg-[#FEFAF3]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#84A282]"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-[#1A1B1E]">نص الرسالة</label>
                  <textarea
                    required
                    rows={4}
                    value={msgBody}
                    onChange={(e) => setMsgBody(e.target.value)}
                    placeholder="اكتب رسالتك لصاحب المصنع هنا..."
                    className="rounded-xl border border-[#B8CFB3] bg-[#FEFAF3]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#84A282]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isPending}
                  className="px-6 py-3 rounded-xl bg-[#84A282] text-[#FEFAF3] text-sm font-black hover:bg-[#739171] disabled:opacity-50 inline-flex items-center gap-2"
                >
                  {isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                  <span>إرسال الإشعار الآن</span>
                </button>
              </form>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-black text-[#1A1B1E]">سجل الإشعارات المرسلة</h3>
              {sentMessages.length === 0 ? (
                <div className="rounded-2xl border border-[#B8CFB3] bg-white p-6 text-center text-xs text-[#1A1B1E]/60">
                  لم ترسل أي إشعارات بعد.
                </div>
              ) : (
                sentMessages.map((m) => (
                  <div key={m.id} className="rounded-xl border border-[#B8CFB3]/70 bg-white p-4 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-black text-[#1A1B1E]">{m.title}</span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#FEFAF3] border border-[#B8CFB3]">
                        إلى: {m.factoryName}
                      </span>
                    </div>
                    <p className="text-xs text-[#1A1B1E]/75">{m.body}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}