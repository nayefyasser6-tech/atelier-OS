'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, X, ClipboardList, Plus } from 'lucide-react';
import OrderCard, { type OrderRecord } from '@/components/orders/OrderCard';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

export type OrderWithRework = OrderRecord & {
  is_fitting_rework?: boolean | null;
};

interface OrdersListClientProps {
  orders: OrderWithRework[];
  canCreateOrder: boolean;
}

type FilterTab = 'active' | 'in_progress' | 'rework' | 'ready' | 'archived';

const LIST_LABELS = {
  ar: {
    searchPlaceholder: 'ابحث باسم الزبونة أو اسم الموديل...',
    noOrdersTitle: 'لا توجد طلبات حتى الآن',
    noOrdersDesc: 'ابدأ بإضافة أول طلب زبونة ليظهر هنا ككرت متابعة فوري.',
    addFirstOrder: 'إضافة أول طلب',
    noMatchesTitle: 'لا توجد طلبات مطابقة لهذا الفلتر أو البحث',
    noMatchesDesc: 'جرّب اختيار تبويب آخر أو مسح كلمة البحث.',
  },
  tr: {
    searchPlaceholder: 'Müşteri adı veya model adına göre ara...',
    noOrdersTitle: 'Henüz sipariş yok',
    noOrdersDesc: 'Takip kartının burada görünmesi için ilk müşteri siparişini ekleyin.',
    addFirstOrder: 'İlk Siparişi Ekle',
    noMatchesTitle: 'Bu filtre veya arama ile eşleşen sipariş bulunamadı',
    noMatchesDesc: 'Başka bir sekme seçmeyi veya aramayı temizlemeyi deneyin.',
  },
  en: {
    searchPlaceholder: 'Search by customer name or model name...',
    noOrdersTitle: 'No orders yet',
    noOrdersDesc: 'Start by adding your first customer order to track it here.',
    addFirstOrder: 'Add First Order',
    noMatchesTitle: 'No orders match this filter or search',
    noMatchesDesc: 'Try selecting another tab or clearing the search term.',
  },
};

export default function OrdersListClient({
  orders,
  canCreateOrder,
}: OrdersListClientProps) {
  const { t, lang } = useWorkspaceLang();
  const labels = LIST_LABELS[lang];

  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<FilterTab>('active');

  const counts = useMemo(() => {
    const active = orders.filter((o) => o.status !== 'delivered');
    return {
      active: active.length,
      in_progress: active.filter(
        (o) => o.status !== 'ready' && !o.is_fitting_rework
      ).length,
      rework: active.filter((o) => Boolean(o.is_fitting_rework)).length,
      ready: active.filter((o) => o.status === 'ready').length,
      archived: orders.filter((o) => o.status === 'delivered').length,
    };
  }, [orders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return orders.filter((order) => {
      if (activeTab === 'active' && order.status === 'delivered') return false;
      if (
        activeTab === 'in_progress' &&
        (order.status === 'delivered' ||
          order.status === 'ready' ||
          order.is_fitting_rework)
      ) {
        return false;
      }
      if (
        activeTab === 'rework' &&
        (!order.is_fitting_rework || order.status === 'delivered')
      ) {
        return false;
      }
      if (activeTab === 'ready' && order.status !== 'ready') return false;
      if (activeTab === 'archived' && order.status !== 'delivered') return false;

      if (!q) return true;
      const nameMatch = (order.customer_name || '').toLowerCase().includes(q);
      const modelMatch = (order.model_name || '').toLowerCase().includes(q);
      return nameMatch || modelMatch;
    });
  }, [orders, activeTab, searchQuery]);

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'active', label: t.common.allActive, count: counts.active },
    { id: 'in_progress', label: t.common.inProgress, count: counts.in_progress },
    { id: 'rework', label: t.common.fittingRework, count: counts.rework },
    { id: 'ready', label: t.common.readyForDelivery, count: counts.ready },
    { id: 'archived', label: t.common.archive, count: counts.archived },
  ];

  return (
    <div className="space-y-6">
      {/* شريط البحث + أزرار الفلترة */}
      <div className="space-y-4 rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm">
        <div className="relative">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#84A282]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={labels.searchPlaceholder}
            className="w-full rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] py-2.5 pe-10 ps-10 text-base text-[#1A1B1E] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#84A282]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear"
              className="absolute end-3 top-1/2 -translate-y-1/2 rounded-lg p-1 text-gray-500 hover:bg-[#F6E2E9] hover:text-[#1A1B1E]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* أزرار الفلترة */}
        <div className="flex flex-wrap items-center gap-2">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            const isReworkTab = tab.id === 'rework';

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-black transition sm:text-sm ${
                  isSelected
                    ? 'bg-[#84A282] text-white shadow-sm'
                    : isReworkTab && tab.count > 0
                    ? 'border border-rose-200 bg-[#F6E2E9]/70 text-[#1A1B1E] hover:bg-[#F6E2E9]'
                    : 'border border-[#B8CFB3] bg-[#FEFAF3] text-[#1A1B1E] hover:border-[#84A282]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-black ${
                    isSelected
                      ? 'bg-white/20 text-white'
                      : 'bg-white text-[#1A1B1E]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* شبكة الطلبات */}
      {orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#B8CFB3] bg-white px-6 py-16 text-center">
          <ClipboardList className="h-12 w-12 text-[#84A282]" />
          <h2 className="mt-4 text-xl font-black text-[#1A1B1E]">
            {labels.noOrdersTitle}
          </h2>
          <p className="mt-1 text-sm font-medium text-gray-500">
            {labels.noOrdersDesc}
          </p>
          {canCreateOrder && (
            <Link
              href="/workspace/orders/new"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#84A282] px-6 py-3 text-sm font-black text-white transition hover:bg-[#728f70]"
            >
              <Plus className="h-5 w-5" />
              {labels.addFirstOrder}
            </Link>
          )}
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#B8CFB3] bg-white px-6 py-12 text-center">
          <p className="text-base font-black text-[#1A1B1E]">
            {labels.noMatchesTitle}
          </p>
          <p className="mt-1 text-xs font-medium text-gray-500">
            {labels.noMatchesDesc}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredOrders.map((order) => (
            <OrderCard
              key={order.id}
              order={order}
              isReadOnly={!canCreateOrder}
            />
          ))}
        </div>
      )}
    </div>
  );
}