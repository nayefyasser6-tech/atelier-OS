'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/utils/supabase/server';

export async function markPlatformMessageReadAction(messageId: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return;

  await supabase
    .from('platform_messages')
    .update({ is_read: true })
    .eq('id', messageId);

  revalidatePath('/workspace', 'layout');
}