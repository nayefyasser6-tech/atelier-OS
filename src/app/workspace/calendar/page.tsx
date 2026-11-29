import { redirect } from 'next/navigation';
import { Calendar } from 'lucide-react';
import { createClient } from '@/utils/supabase/server';
import FactoryCalendar, { CalendarEvent } from '@/components/calendar/FactoryCalendar';
import { getWorkspaceDict } from '@/lib/i18n/workspace';

export default async function CalendarPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('users')
    .select('role, factory_id, factories(language)')
    .eq('id', user.id)
    .single();

  if (!profile) redirect('/login');

  const factoryObj = Array.isArray(profile.factories) ? profile.factories[0] : profile.factories;
  const t = getWorkspaceDict(factoryObj?.language);
  const cp = t.calendarPage;
  const stageLabels = cp.fittingStages as Record<string, string>;

  const [{ data: orders }, { data: fittings }] = await Promise.all([
    supabase
      .from('orders')
      .select('id, customer_name, model_name, status, delivery_date, first_fitting_date, is_fitting_rework')
      .eq('factory_id', profile.factory_id),
    supabase
      .from('fittings_history')
      .select('id, order_id, fitting_date, stage')
      .eq('factory_id', profile.factory_id),
  ]);

  const orderMap = new Map((orders ?? []).map((o) => [o.id, o]));
  const events: CalendarEvent[] = [];

  for (const order of orders ?? []) {
    const hasFirstFitting = Boolean(order.first_fitting_date);

    if (order.delivery_date) {
      events.push({
        id: `delivery-${order.id}`,
        orderId: order.id,
        customerName: order.customer_name,
        modelName: order.model_name,
        status: order.status,
        date: order.delivery_date.split('T')[0],
        type: 'delivery',
        label: cp.deliveryEvent,
        isCutterTarget: !hasFirstFitting,
        isFittingRework: Boolean(order.is_fitting_rework),
      });
    }
    if (order.first_fitting_date) {
      events.push({
        id: `first-fitting-${order.id}`,
        orderId: order.id,
        customerName: order.customer_name,
        modelName: order.model_name,
        status: order.status,
        date: order.first_fitting_date.split('T')[0],
        type: 'fitting',
        label: cp.firstFittingEvent,
        isCutterTarget: true,
        isFittingRework: Boolean(order.is_fitting_rework),
      });
    }
  }

  for (const fitting of fittings ?? []) {
    if (!fitting.fitting_date) continue;
    const parentOrder = orderMap.get(fitting.order_id);
    if (!parentOrder) continue;

    events.push({
      id: `fitting-${fitting.id}`,
      orderId: parentOrder.id,
      customerName: parentOrder.customer_name,
      modelName: parentOrder.model_name,
      status: parentOrder.status,
      date: fitting.fitting_date.split('T')[0],
      type: 'fitting',
      label: stageLabels[fitting.stage] ?? cp.defaultFittingEvent,
      isCutterTarget: false,
      isFittingRework: Boolean(parentOrder.is_fitting_rework),
    });
  }

  return (
    <main className="min-h-screen w-full bg-[#FEFAF3] px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-7xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#B8CFB3] pb-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#84A282] text-white shadow-sm">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-black text-neutral-900 sm:text-2xl">{cp.title}</h1>
              <p className="text-xs font-medium text-neutral-600 sm:text-sm">{cp.subtitle}</p>
            </div>
          </div>
        </header>

        <FactoryCalendar events={events} userRole={profile.role} />
      </div>
    </main>
  );
}