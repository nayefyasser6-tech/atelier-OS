import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import OrdersListClient, {
  type OrderWithRework,
} from '@/components/orders/OrdersListClient';
import { getWorkspaceDict } from '@/lib/i18n/workspace';
import { Plus } from 'lucide-react';

export default async function WorkspacePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('users')
    .select('role, factory_id, factories(language)')
    .eq('id', user.id)
    .single();

  if (!profile) redirect('/login');

  if (profile.role === 'cutter') redirect('/workspace/cutter');
  if (profile.role === 'tailor') redirect('/workspace/tailor');
  if (profile.role === 'embellisher') redirect('/workspace/embellishment');

  const factoryObj = Array.isArray(profile.factories)
    ? profile.factories[0]
    : profile.factories;
  const t = getWorkspaceDict(factoryObj?.language);

  const canCreateOrder = ['admin', 'sales'].includes(profile.role);

  const { data: orders, error } = await supabase
    .from('orders')
    .select(
      'id, customer_name, customer_phone, model_name, status, is_fitting_rework, delivery_date, first_fitting_date, model_images, notes, sales_by, created_at'
    )
    .eq('factory_id', profile.factory_id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching orders:', error);
  }

  const ordersList: OrderWithRework[] = orders || [];

  return (
    <div className="min-h-screen bg-[#FEFAF3] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-black text-[#1A1B1E]">{t.workspacePage.title}</h1>
            <p className="mt-1 text-sm font-bold text-gray-600">
              {t.workspacePage.totalOrders(ordersList.length)}
            </p>
          </div>

          {canCreateOrder && (
            <Link
              href="/workspace/orders/new"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#84A282] px-6 py-3 text-sm font-black text-white shadow-sm transition hover:bg-[#728f70]"
            >
              <Plus className="h-5 w-5" />
              {t.workspacePage.addNewOrder}
            </Link>
          )}
        </div>

        <OrdersListClient orders={ordersList} canCreateOrder={canCreateOrder} />
      </div>
    </div>
  );
}