import { notFound } from 'next/navigation';
import { unstable_noStore as noStore } from 'next/cache';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import TrackOrderClient from '@/components/track/TrackOrderClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function CustomerTrackPage({
  params,
}: {
  params: { id: string };
}) {
  noStore();
  const { id } = params;

  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(id)) {
    notFound();
  }

  const supabase = createSupabaseAdmin(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    {
      auth: { persistSession: false },
      global: {
        fetch: (url, options) => fetch(url, { ...options, cache: 'no-store' }),
      },
    }
  );

  const { data: order } = await supabase
    .from('orders')
    .select(
      'id, factory_id, customer_name, model_name, status, delivery_date, first_fitting_date, is_fitting_rework'
    )
    .eq('id', id)
    .single();

  if (!order) {
    notFound();
  }

  const { data: factory } = await supabase
    .from('factories')
    .select(
      'name, logo_url, brand_primary_color, brand_bg_color, brand_bg_image_url'
    )
    .eq('id', order.factory_id)
    .single();

  return <TrackOrderClient order={order} factory={factory} />;
}