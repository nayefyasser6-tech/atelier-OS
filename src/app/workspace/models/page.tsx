import { redirect } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
import ModelLibraryClient, {
  type ModelItem,
} from '@/components/models/ModelLibraryClient';

export default async function ModelsLibraryPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const { data: profile } = await supabase
    .from('users')
    .select('factory_id, role')
    .eq('id', user.id)
    .single();

  if (!profile) {
    redirect('/login');
  }

  const { data: models } = await supabase
    .from('model_library')
    .select('id, folder_name, title, file_url, created_at')
    .eq('factory_id', profile.factory_id)
    .order('created_at', { ascending: false });

  const canManage = profile.role === 'admin' || profile.role === 'sales';

  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-8">
      <ModelLibraryClient
        initialModels={(models as ModelItem[]) || []}
        factoryId={profile.factory_id}
        canManage={canManage}
      />
    </div>
  );
}