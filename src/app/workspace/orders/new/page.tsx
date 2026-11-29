import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import NewOrderForm from '@/components/orders/NewOrderForm';
import { getWorkspaceDict } from '@/lib/i18n/workspace';
import { ArrowRight } from 'lucide-react';

export default async function NewOrderPage() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('users')
    .select('role, factories(language)')
    .eq('id', user.id)
    .single();

  if (!profile || !['admin', 'sales'].includes(profile.role)) {
    redirect('/workspace');
  }

  const factoryObj = Array.isArray(profile.factories)
    ? profile.factories[0]
    : profile.factories;
  const t = getWorkspaceDict(factoryObj?.language);

  return (
    <div className="min-h-screen bg-[#FEFAF3] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link
              href="/workspace"
              className="mb-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#84A282] hover:underline"
            >
              <ArrowRight className="h-4 w-4" />
              {t.newOrderPage.backToWorkspace}
            </Link>
            <h1 className="text-3xl font-black text-[#1A1B1E]">
              {t.newOrderPage.title}
            </h1>
          </div>
        </div>

        <NewOrderForm />
      </div>
    </div>
  );
}