import React from 'react';
import { redirect } from 'next/navigation';
import { createClient as createSupabaseAdmin } from '@supabase/supabase-js';
import { createClient } from '@/utils/supabase/server';
import SuperAdminGate from '@/components/super-admin/SuperAdminGate';
import SuperAdminClient, {
  FactorySummary,
  SupportMessageItem,
  SentPlatformMessage,
} from '@/components/super-admin/SuperAdminClient';

export const dynamic = 'force-dynamic';

export default async function SuperAdminPage() {
  const superAdminEmail = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  if (
    !superAdminEmail ||
    user.email?.trim().toLowerCase() !== superAdminEmail ||
    !user.email_confirmed_at
  ) {
    redirect('/workspace');
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

  const adminClient = createSupabaseAdmin(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const [factoriesRes, adminsRes, authUsersRes, supportRes, platformRes] =
    await Promise.all([
      adminClient
        .from('factories')
        .select('id, name, phone, subscription_status, trial_ends_at, created_at')
        .order('created_at', { ascending: false }),
      adminClient
        .from('users')
        .select('id, factory_id, role')
        .eq('role', 'admin'),
      adminClient.auth.admin.listUsers({ perPage: 1000 }),
      adminClient
        .from('support_messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100),
      adminClient
        .from('platform_messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50),
    ]);

  const authEmailMap = new Map<string, string>();
  (authUsersRes.data?.users || []).forEach((u) => {
    if (u.email) authEmailMap.set(u.id, u.email);
  });

  const factoryOwnerEmailMap = new Map<string, string>();
  (adminsRes.data || []).forEach((u) => {
    if (u.factory_id && !factoryOwnerEmailMap.has(u.factory_id)) {
      const email = authEmailMap.get(u.id);
      if (email) factoryOwnerEmailMap.set(u.factory_id, email);
    }
  });

  const factoryNameMap = new Map<string, string>();
  const summaries: FactorySummary[] = (factoriesRes.data || []).map((f) => {
    factoryNameMap.set(f.id, f.name);
    return {
      id: f.id,
      name: f.name,
      phone: f.phone,
      ownerEmail: factoryOwnerEmailMap.get(f.id) || null,
      subscription_status: f.subscription_status,
      trial_ends_at: f.trial_ends_at,
      created_at: f.created_at,
    };
  });

  const supportMessages: SupportMessageItem[] = (supportRes.data || []).map(
    (m) => ({
      id: m.id,
      name: m.name,
      factory_name: m.factory_name,
      email: m.email,
      phone: m.phone,
      message: m.message,
      is_registered_client: Boolean(m.is_registered_client),
      status: m.status === 'resolved' ? 'resolved' : 'new',
      created_at: m.created_at,
    })
  );

  const sentMessages: SentPlatformMessage[] = (platformRes.data || []).map(
    (m) => ({
      id: m.id,
      factory_id: m.factory_id,
      factoryName: m.factory_id
        ? factoryNameMap.get(m.factory_id) || 'مصنع محذوف'
        : 'جميع المصانع',
      title: m.title,
      body: m.body,
      is_read: Boolean(m.is_read),
      created_at: m.created_at,
    })
  );

  return (
    <SuperAdminGate>
      <SuperAdminClient
        factories={summaries}
        supportMessages={supportMessages}
        sentMessages={sentMessages}
        adminEmail={user.email || ''}
      />
    </SuperAdminGate>
  );
}