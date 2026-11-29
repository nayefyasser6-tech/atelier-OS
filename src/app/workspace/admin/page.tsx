import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import AdminDashboardClient from '@/components/admin/AdminDashboardClient';
import type { FactoryLanguage } from '@/app/workspace/admin/language-actions';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('users')
    .select('id, role, factory_id')
    .eq('id', user.id)
    .single();

  if (!profile || profile.role !== 'admin') {
    redirect('/workspace');
  }

  const [
    { data: factory },
    { data: members },
    { data: orders },
    { data: platformMessages },
  ] = await Promise.all([
    supabase
      .from('factories')
      .select(
        'id, name, subscription_status, trial_ends_at, created_at, logo_url, brand_primary_color, brand_bg_color, brand_bg_image_url, language'
      )
      .eq('id', profile.factory_id)
      .single(),
    supabase
      .from('users')
      .select('id, full_name, role, can_final_qc, login_email, login_password')
      .eq('factory_id', profile.factory_id)
      .order('role', { ascending: true }),
    supabase
      .from('orders')
      .select('id, status, is_fitting_rework, created_at')
      .eq('factory_id', profile.factory_id),
    supabase
      .from('platform_messages')
      .select('id, factory_id, title, body, created_at')
      .or(`factory_id.is.null,factory_id.eq.${profile.factory_id}`)
      .eq('is_read', false)
      .order('created_at', { ascending: false })
      .limit(5),
  ]);

  const lang = (factory?.language as FactoryLanguage) || 'ar';

  return (
    <AdminDashboardClient
      currentAdminId={profile.id}
      factory={{
        id: factory?.id ?? profile.factory_id,
        name: factory?.name ?? null,
        subscription_status: factory?.subscription_status ?? null,
        trial_ends_at: factory?.trial_ends_at ?? null,
        created_at: factory?.created_at ?? null,
        logo_url: factory?.logo_url ?? null,
        brand_primary_color: factory?.brand_primary_color ?? '#84A282',
        brand_bg_color: factory?.brand_bg_color ?? '#FEFAF3',
        brand_bg_image_url: factory?.brand_bg_image_url ?? null,
        language: lang,
      }}
      initialMembers={members ?? []}
      orders={orders ?? []}
      platformNotifications={platformMessages ?? []}
    />
  );
}