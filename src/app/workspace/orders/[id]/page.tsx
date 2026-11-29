import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowRight, MessageCircle, Phone, UserCheck, RotateCcw } from 'lucide-react';
import { createClient } from '@/utils/supabase/server';
import { getOrderStatusMeta } from '@/lib/constants/order-status';
import { getWorkspaceDict } from '@/lib/i18n/workspace';
import OrderBasicAccordion from '@/components/orders/OrderBasicAccordion';
import OrderDatesEditor from '@/components/orders/OrderDatesEditor';
import FittingCard, { type FittingRecord } from '@/components/orders/FittingCard';
import NewFittingForm from '@/components/orders/NewFittingForm';
import OrderProductionActions from '@/components/orders/OrderProductionActions';
import ShareTrackingLink from '@/components/orders/ShareTrackingLink';
import OrderArchiveDeleteActions from '@/components/orders/OrderArchiveDeleteActions';

function buildWhatsAppUrl(phone: string, message: string) {
  const cleaned = phone.replace(/[^\d]/g, '');
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}

const REWORK_TEAM_TITLE: Record<string, string> = {
  ar: 'فريق تعديلات البروفا',
  tr: 'Prova Tadilat Ekibi',
  en: 'Fitting Rework Team',
};

export default async function OrderDetailsPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams?: { from?: string };
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const { data: userProfile } = await supabase
    .from('users')
    .select('role, factory_id, can_final_qc, factories(language)')
    .eq('id', user.id)
    .single();

  if (!userProfile?.factory_id) redirect('/workspace');

  const factoryObj = Array.isArray(userProfile.factories)
    ? userProfile.factories[0]
    : userProfile.factories;
  const lang = factoryObj?.language || 'ar';
  const t = getWorkspaceDict(lang);

  const canManageOrder =
    userProfile.role === 'admin' || userProfile.role === 'sales';

  const { data: order, error: orderError } = await supabase
    .from('orders')
    .select('*')
    .eq('id', params.id)
    .eq('factory_id', userProfile.factory_id)
    .single();

  if (orderError || !order) notFound();

  const { data: fittings } = await supabase
    .from('fittings_history')
    .select('id, stage, fitting_date, notes, image_urls, created_at')
    .eq('order_id', order.id)
    .eq('factory_id', userProfile.factory_id)
    .order('created_at', { ascending: false });

  const statusMeta = getOrderStatusMeta(order.status);
  const statusMap = t.statuses as Record<string, string>;
  const translatedStatus = statusMap[order.status] || statusMeta.label;

  const customerPhone: string | null =
    order.customer_phone || order.phone || null;

  const modelImages: string[] = Array.isArray(order.model_images)
    ? order.model_images.filter(Boolean)
    : [];

  const measurementsObj =
    order.measurements && typeof order.measurements === 'object'
      ? (order.measurements as Record<string, string | number | null | undefined>)
      : {};

  const measurements = Object.entries(measurementsObj)
    .filter(
      ([, val]) => val !== null && val !== undefined && String(val).trim() !== ''
    )
    .map(([key, val]) => ({
      key,
      label: key,
      value: String(val),
    }));

  const from = searchParams?.from;
  const backHref =
    from === 'tailor' || userProfile.role === 'tailor'
      ? '/workspace/tailor'
      : from === 'embellishment' || userProfile.role === 'embellisher'
      ? '/workspace/embellishment'
      : from === 'cutter' || userProfile.role === 'cutter'
      ? '/workspace/cutter'
      : from === 'calendar'
      ? '/workspace/calendar'
      : '/workspace';

  const staffBadges = [
    order.sales_by ? { label: t.orderDetails.staffLabels.sales, name: order.sales_by } : null,
    order.cut_by ? { label: t.orderDetails.staffLabels.cutter, name: order.cut_by } : null,
    order.sewn_by ? { label: t.orderDetails.staffLabels.tailor, name: order.sewn_by } : null,
    order.embellished_by ? { label: t.orderDetails.staffLabels.embellisher, name: order.embellished_by } : null,
    order.qc_checked_by ? { label: t.orderDetails.staffLabels.qc, name: order.qc_checked_by } : null,
  ].filter(Boolean) as { label: string; name: string }[];

  const reworkStaffBadges = [
    order.rework_sewn_by ? { label: t.orderDetails.staffLabels.tailor, name: order.rework_sewn_by } : null,
    order.rework_embellished_by ? { label: t.orderDetails.staffLabels.embellisher, name: order.rework_embellished_by } : null,
    order.rework_qc_checked_by ? { label: t.orderDetails.staffLabels.qc, name: order.rework_qc_checked_by } : null,
  ].filter(Boolean) as { label: string; name: string }[];

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#FEFAF3] px-3 py-5 sm:px-6 lg:px-8">
      <div className="w-full space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={backHref}
            className="inline-flex items-center gap-2 rounded-xl border border-[#B8CFB3] bg-white px-4 py-2 text-sm font-bold text-[#1A1B1E] transition hover:bg-[#F6E2E9]/40"
          >
            <ArrowRight className="h-4 w-4 text-[#84A282]" />
            <span>{t.orderDetails.back}</span>
          </Link>

          <div className="flex items-center gap-2">
            {order.is_fitting_rework && (
              <span className="rounded-full border border-rose-300 bg-[#F6E2E9] px-3 py-1 text-xs font-black text-rose-900">
                {t.common.fittingRework}
              </span>
            )}
            <span
              className={`rounded-full border px-4 py-1.5 text-xs font-black sm:text-sm ${statusMeta.badgeClass}`}
            >
              {translatedStatus}
            </span>
          </div>
        </div>

        <header className="flex flex-col gap-4 border-b border-[#B8CFB3]/70 pb-5 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="break-words text-2xl font-black tracking-tight text-[#1A1B1E] sm:text-4xl">
            {order.customer_name || t.orderDetails.unnamed}
          </h1>

          {canManageOrder && customerPhone && (
            <div className="flex flex-wrap items-center gap-2">
              <span
                dir="ltr"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#B8CFB3] bg-white px-3.5 py-2 text-sm font-bold text-[#1A1B1E]"
              >
                <Phone className="h-4 w-4 text-[#84A282]" />
                {customerPhone}
              </span>

              <a
                href={buildWhatsAppUrl(
                  customerPhone,
                  t.orderDetails.whatsappMsg(order.customer_name || '')
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#84A282] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#739171]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.orderDetails.whatsapp}</span>
              </a>
            </div>
          )}
        </header>

        {canManageOrder && (
          <ShareTrackingLink
            orderId={order.id}
            customerName={order.customer_name || ''}
            customerPhone={customerPhone}
          />
        )}

        <OrderBasicAccordion
          orderId={order.id}
          canEdit={canManageOrder}
          measurements={measurements}
          deliveryDate={order.delivery_date || null}
          firstFittingDate={order.first_fitting_date || null}
          modelName={order.model_name || null}
          notes={order.notes || null}
          modelImages={modelImages}
        />

        {canManageOrder && (
          <OrderDatesEditor
            orderId={order.id}
            firstFittingDate={order.first_fitting_date || null}
            deliveryDate={order.delivery_date || null}
          />
        )}

        {canManageOrder && <NewFittingForm orderId={order.id} />}

        <section className="space-y-3">
          {!fittings || fittings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#B8CFB3] bg-white/70 p-6 text-center text-sm font-medium text-[#1A1B1E]/60">
              {t.orderDetails.noFittings}
            </div>
          ) : (
            (fittings as FittingRecord[]).map((fitting) => (
              <FittingCard
                key={fitting.id}
                fitting={fitting}
                orderId={order.id}
                canDelete={canManageOrder}
              />
            ))
          )}
        </section>

        <OrderProductionActions
          orderId={order.id}
          status={order.status}
          role={userProfile.role}
          canFinalQc={Boolean(userProfile.can_final_qc)}
          embellishedBy={order.embellished_by || null}
          reworkEmbellishedBy={order.rework_embellished_by || null}
          isFittingRework={Boolean(order.is_fitting_rework)}
          fromSection={from}
        />

        {staffBadges.length > 0 && (
          <section className="rounded-2xl border border-[#B8CFB3] bg-white p-4 shadow-sm space-y-4">
            <div>
              <h2 className="mb-3 flex items-center gap-2 text-xs font-black text-neutral-500">
                <UserCheck className="h-4 w-4 text-[#84A282]" />
                <span>{t.orderDetails.workTeamTitle}</span>
              </h2>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
                {staffBadges.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[#B8CFB3]/70 bg-[#FEFAF3] px-3 py-2"
                  >
                    <p className="text-[11px] font-bold text-neutral-500">
                      {item.label}
                    </p>
                    <p className="mt-0.5 truncate text-xs font-black text-neutral-900">
                      {item.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {reworkStaffBadges.length > 0 && (
              <div className="border-t border-[#B8CFB3]/50 pt-3">
                <h3 className="mb-2.5 flex items-center gap-2 text-xs font-black text-rose-900">
                  <RotateCcw className="h-3.5 w-3.5 text-rose-700" />
                  <span>{REWORK_TEAM_TITLE[lang] || REWORK_TEAM_TITLE.ar}</span>
                </h3>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {reworkStaffBadges.map((item) => (
                    <div
                      key={`rework-${item.label}`}
                      className="rounded-xl border border-rose-200 bg-[#F6E2E9]/50 px-3 py-2"
                    >
                      <p className="text-[11px] font-bold text-rose-900/70">
                        {item.label}
                      </p>
                      <p className="mt-0.5 truncate text-xs font-black text-neutral-900">
                        {item.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        <OrderArchiveDeleteActions
          orderId={order.id}
          currentStatus={order.status}
          userRole={userProfile.role}
        />
      </div>
    </div>
  );
}