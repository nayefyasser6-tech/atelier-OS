'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ChevronRight, ChevronLeft, Calendar as CalendarIcon, ArrowUpLeft, Scissors, Loader2,
} from 'lucide-react';
import { getOrderStatusMeta } from '@/lib/constants/order-status';
import { updateCutterStatusAction } from '@/app/workspace/cutter/actions';
import { useWorkspaceLang } from '@/components/workspace/LanguageProvider';

export interface CalendarEvent {
  id: string;
  orderId: string;
  customerName: string;
  modelName: string | null;
  status: string;
  date: string;
  type: 'delivery' | 'fitting';
  label: string;
}

interface MergedDayEvent {
  key: string;
  orderId: string;
  customerName: string;
  modelName: string | null;
  status: string;
  date: string;
  types: Array<'delivery' | 'fitting'>;
  labels: string[];
}

interface FactoryCalendarProps {
  events: CalendarEvent[];
  userRole: string;
}

function toDateKey(year: number, monthIndex: number, day: number): string {
  const mm = String(monthIndex + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${year}-${mm}-${dd}`;
}

function formatLatinDate(dateKey: string): string {
  const parts = dateKey.split('-');
  if (parts.length !== 3) return dateKey;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export default function FactoryCalendar({ events: initialEvents, userRole }: FactoryCalendarProps) {
  const { t, dir } = useWorkspaceLang();
  const fc = t.factoryCalendar;
  const statusMap = t.statuses as Record<string, string>;

  const today = new Date();
  const todayKey = toDateKey(today.getFullYear(), today.getMonth(), today.getDate());

  const [events, setEvents] = useState<CalendarEvent[]>(initialEvents);
  const [currentYear, setCurrentYear] = useState<number>(today.getFullYear());
  const [currentMonth, setCurrentMonth] = useState<number>(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<string>(todayKey);
  const [filterType, setFilterType] = useState<'all' | 'pending_cut' | 'delivery' | 'fitting'>('all');
  const [addingOrderId, setAddingOrderId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const canCut = userRole === 'admin' || userRole === 'cutter';

  async function handleAddToCutting(orderId: string) {
    setActionError(null);
    setAddingOrderId(orderId);

    const result = await updateCutterStatusAction({ orderId, status: 'cutting' });

    if (!result.success) {
      setActionError(result.error ?? fc.addToCuttingError);
      setAddingOrderId(null);
      return;
    }

    setEvents((prev) => prev.map((ev) => (ev.orderId === orderId ? { ...ev, status: 'cutting' } : ev)));
    setAddingOrderId(null);
  }

  const filteredEvents = useMemo(() => {
    if (filterType === 'all') return events;
    if (filterType === 'pending_cut') return events.filter((e) => e.status === 'pending');
    return events.filter((e) => e.type === filterType);
  }, [events, filterType]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, MergedDayEvent[]>();
    for (const ev of filteredEvents) {
      const dayList = map.get(ev.date) ?? [];
      const existing = dayList.find((item) => item.orderId === ev.orderId);
      if (existing) {
        if (!existing.types.includes(ev.type)) existing.types.push(ev.type);
        if (!existing.labels.includes(ev.label)) existing.labels.push(ev.label);
      } else {
        dayList.push({
          key: `${ev.date}-${ev.orderId}`,
          orderId: ev.orderId,
          customerName: ev.customerName,
          modelName: ev.modelName,
          status: ev.status,
          date: ev.date,
          types: [ev.type],
          labels: [ev.label],
        });
      }
      map.set(ev.date, dayList);
    }
    return map;
  }, [filteredEvents]);

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const startOffset = (firstDayOfMonth.getDay() + 1) % 7;
    const cells: (number | null)[] = [];
    for (let i = 0; i < startOffset; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    while (cells.length % 7 !== 0) cells.push(null);
    return cells;
  }, [currentYear, currentMonth]);

  function goToPrevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  }

  function goToNextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  }

  function goToToday() {
    const now = new Date();
    setCurrentYear(now.getFullYear());
    setCurrentMonth(now.getMonth());
    setSelectedDate(toDateKey(now.getFullYear(), now.getMonth(), now.getDate()));
  }

  const selectedDayEvents = eventsByDate.get(selectedDate) ?? [];

  return (
    <div className="space-y-5">
      {actionError && (
        <div className="rounded-xl border border-rose-200 bg-[#F6E2E9] px-4 py-3 text-sm font-bold text-rose-900">
          {actionError}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#B8CFB3] bg-white p-3.5 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goToPrevMonth}
            aria-label={fc.prevMonth}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#B8CFB3] bg-[#FEFAF3] text-neutral-800 transition-colors hover:bg-[#B8CFB3]/30"
          >
            {dir === 'rtl' ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </button>

          <div className="min-w-[140px] text-center">
            <span className="text-base font-black text-neutral-900 sm:text-lg">
              {t.months[currentMonth]} <span dir="ltr">{currentYear}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={goToNextMonth}
            aria-label={fc.nextMonth}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#B8CFB3] bg-[#FEFAF3] text-neutral-800 transition-colors hover:bg-[#B8CFB3]/30"
          >
            {dir === 'rtl' ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
          </button>

          <button
            type="button"
            onClick={goToToday}
            className="ms-1 rounded-lg border border-[#B8CFB3] bg-[#FEFAF3] px-3 py-1.5 text-xs font-bold text-neutral-800 transition-colors hover:bg-[#84A282] hover:text-white"
          >
            {fc.today}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-[#FEFAF3] p-1">
          <button
            type="button"
            onClick={() => setFilterType('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              filterType === 'all' ? 'bg-[#84A282] text-white' : 'text-neutral-700 hover:bg-white'
            }`}
          >
            {fc.filterAll}
          </button>

          {canCut && (
            <button
              type="button"
              onClick={() => setFilterType('pending_cut')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                filterType === 'pending_cut' ? 'bg-emerald-600 text-white' : 'text-neutral-700 hover:bg-white'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 ring-1 ring-white" />
              <span>{fc.filterPendingCut}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setFilterType('delivery')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              filterType === 'delivery' ? 'bg-[#84A282] text-white' : 'text-neutral-700 hover:bg-white'
            }`}
          >
            {fc.filterDelivery}
          </button>

          <button
            type="button"
            onClick={() => setFilterType('fitting')}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
              filterType === 'fitting' ? 'bg-[#84A282] text-white' : 'text-neutral-700 hover:bg-white'
            }`}
          >
            {fc.filterFitting}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 px-1 text-xs font-bold text-neutral-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          {fc.legendAvailable}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
          {fc.legendBusy}
        </span>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#B8CFB3] bg-white shadow-sm">
        <div className="grid grid-cols-7 border-b border-[#B8CFB3] bg-[#FEFAF3]">
          {fc.weekdays.map((day) => (
            <div key={day} className="py-2.5 text-center text-xs font-black text-neutral-700 sm:text-sm">
              {day}
            </div>
          ))}
        </div>

        <div className={`grid grid-cols-7 divide-x ${dir === 'rtl' ? 'divide-x-reverse' : ''} divide-[#B8CFB3]/40`}>
          {calendarDays.map((day, idx) => {
            if (day === null) {
              return (
                <div key={`empty-${idx}`} className="min-h-[68px] border-b border-[#B8CFB3]/40 bg-[#FEFAF3]/40 sm:min-h-[110px]" />
              );
            }

            const dateKey = toDateKey(currentYear, currentMonth, day);
            const dayEvents = eventsByDate.get(dateKey) ?? [];
            const isToday = dateKey === todayKey;
            const isSelected = dateKey === selectedDate;

            return (
              <div
                key={dateKey}
                onClick={() => setSelectedDate(dateKey)}
                className={`min-h-[68px] cursor-pointer border-b border-[#B8CFB3]/40 p-1.5 transition-colors sm:min-h-[110px] sm:p-2 ${
                  isSelected ? 'bg-[#F6E2E9]/50 ring-2 ring-inset ring-[#84A282]' : 'hover:bg-[#FEFAF3]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    dir="ltr"
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-black sm:h-7 sm:w-7 sm:text-sm ${
                      isToday ? 'bg-[#84A282] text-white' : 'text-neutral-800'
                    }`}
                  >
                    {day}
                  </span>

                  {dayEvents.length > 0 && (
                    <span dir="ltr" className="text-[10px] font-bold text-neutral-500 sm:hidden">
                      {dayEvents.length}
                    </span>
                  )}
                </div>

                {dayEvents.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1 sm:hidden">
                    {dayEvents.slice(0, 4).map((ev) => (
                      <span
                        key={ev.key}
                        className={`h-2 w-2 rounded-full ${ev.status === 'pending' ? 'bg-emerald-500' : 'bg-rose-500'}`}
                      />
                    ))}
                  </div>
                )}

                <div className="mt-1.5 hidden space-y-1 sm:block">
                  {dayEvents.slice(0, 3).map((ev) => {
                    const isAvailableForCut = ev.status === 'pending';
                    return (
                      <div
                        key={ev.key}
                        className={`truncate rounded-md border px-1.5 py-0.5 text-[11px] font-bold ${
                          isAvailableForCut
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                            : 'border-rose-200 bg-rose-50 text-rose-900'
                        }`}
                      >
                        {ev.customerName}
                      </div>
                    );
                  })}
                  {dayEvents.length > 3 && (
                    <p className="px-1 text-[10px] font-bold text-neutral-500">
                      {fc.moreEvents(dayEvents.length - 3)}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <section className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm">
        <div className="mb-3 flex items-center justify-between border-b border-[#FEFAF3] pb-2.5">
          <div className="flex items-center gap-2">
            <CalendarIcon className="h-4 w-4 text-[#84A282]" />
            <h2 className="text-base font-black text-neutral-900">
              {fc.dayAppointments}{' '}
              <span dir="ltr" className="text-[#84A282]">
                {formatLatinDate(selectedDate)}
              </span>
            </h2>
          </div>
          <span className="rounded-full border border-[#B8CFB3] bg-[#FEFAF3] px-2.5 py-0.5 text-xs font-bold text-neutral-700">
            {fc.ordersCount(selectedDayEvents.length)}
          </span>
        </div>

        {selectedDayEvents.length === 0 ? (
          <p className="py-4 text-center text-sm font-medium text-neutral-500">{fc.noEventsDay}</p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {selectedDayEvents.map((ev) => {
              const statusMeta = getOrderStatusMeta(ev.status);
              const translatedStatus = statusMap[ev.status] || statusMeta.label;
              const isAdding = addingOrderId === ev.orderId;
              const isAvailableForCut = ev.status === 'pending';

              return (
                <div
                  key={ev.key}
                  className={`flex flex-col justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                    isAvailableForCut
                      ? 'border-emerald-300 bg-emerald-50/40 hover:bg-white'
                      : 'border-rose-200 bg-rose-50/40 hover:bg-white'
                  }`}
                >
                  <Link href={`/workspace/orders/${ev.orderId}?from=calendar`} className="group flex items-start justify-between gap-2">
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {ev.labels.map((lbl) => (
                          <span
                            key={lbl}
                            className="inline-block rounded-md bg-white px-2 py-0.5 text-[11px] font-bold text-neutral-800 border border-[#B8CFB3]/70"
                          >
                            {lbl}
                          </span>
                        ))}

                        <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold ${statusMeta.badgeClass}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${statusMeta.dotColor}`} />
                          {translatedStatus}
                        </span>
                      </div>

                      <p className="truncate text-sm font-black text-neutral-900 group-hover:text-[#84A282]">
                        {ev.customerName}
                      </p>
                      {ev.modelName && <p className="truncate text-xs font-medium text-neutral-600">{ev.modelName}</p>}
                    </div>

                    <ArrowUpLeft className="h-4 w-4 shrink-0 text-neutral-400 group-hover:text-[#84A282]" />
                  </Link>

                  {canCut && isAvailableForCut ? (
                    <button
                      type="button"
                      disabled={isAdding}
                      onClick={() => handleAddToCutting(ev.orderId)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#84A282] px-3 py-2 text-xs font-black text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                    >
                      {isAdding ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Scissors className="h-3.5 w-3.5" />}
                      <span>{fc.addToCuttingBtn}</span>
                    </button>
                  ) : (
                    <div className="rounded-lg border border-rose-200 bg-white/80 px-3 py-1.5 text-center text-[11px] font-bold text-rose-800">
                      {fc.takenInProgress}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}