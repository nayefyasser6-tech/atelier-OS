import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import MessagesInboxClient, {
  type InboxMessage,
} from '@/components/messages/MessagesInboxClient';

export default async function MessagesPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const { data: profile } = await supabase
    .from('users')
    .select('factory_id, role')
    .eq('id', user.id)
    .single();

  if (!profile || (profile.role !== 'admin' && profile.role !== 'sales')) {
    redirect('/workspace');
  }

  const { data: messages } = await supabase
    .from('customer_messages')
    .select(
      'id, order_id, customer_name, message, is_read, created_at, orders(customer_phone, model_name)'
    )
    .eq('factory_id', profile.factory_id)
    .order('created_at', { ascending: false });

  const formatted: InboxMessage[] = (messages || []).map((row) => {
    const orderInfo = Array.isArray(row.orders) ? row.orders[0] : row.orders;
    return {
      id: row.id,
      order_id: row.order_id,
      customer_name: row.customer_name,
      message: row.message,
      is_read: row.is_read,
      created_at: row.created_at,
      customer_phone: orderInfo?.customer_phone || null,
      model_name: orderInfo?.model_name || null,
    };
  });

  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
      <MessagesInboxClient initialMessages={formatted} />
    </div>
  );
}