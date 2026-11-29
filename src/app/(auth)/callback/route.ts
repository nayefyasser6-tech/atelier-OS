import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { createClient as createAdminClient } from '@supabase/supabase-js';

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get('code');
  const rawNext = searchParams.get('next') ?? '/workspace';

  // حماية ضد Open Redirect: السماح بالمسارات النسبية الآمنة فقط
  const next =
    rawNext.startsWith('/') && !rawNext.startsWith('//') && !rawNext.includes('\\')
      ? rawNext
      : '/workspace';

  if (code) {
    const response = NextResponse.redirect(`${origin}${next}`);

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options)
            );
          },
        },
      }
    );

    const {
      data: { user },
      error,
    } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && user) {
      const supabaseAdmin = createAdminClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      );

      const { data: existingUser } = await supabaseAdmin
        .from('users')
        .select('id')
        .eq('id', user.id)
        .single();

      if (!existingUser) {
        const trialEndsAt = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();
        const ownerName =
          user.user_metadata?.full_name || user.email?.split('@')[0] || 'مدير المصنع';
        const factoryName = `مشغل ${ownerName}`;

        const { data: newFactory } = await supabaseAdmin
          .from('factories')
          .insert({
            name: factoryName,
            subscription_status: 'trial',
            trial_ends_at: trialEndsAt,
          })
          .select('id')
          .single();

        if (newFactory) {
          await supabaseAdmin.from('users').insert({
            id: user.id,
            factory_id: newFactory.id,
            full_name: ownerName,
            role: 'admin',
          });
        }
      }

      return response;
    }
  }

  return NextResponse.redirect(`${origin}/login?error=auth_failed`);
}