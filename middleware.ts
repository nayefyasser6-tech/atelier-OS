import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function middleware(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;
  const isWorkspaceRoute = pathname.startsWith('/workspace');
  const isSuperAdminRoute = pathname.startsWith('/super-admin');

  // 1. إذا لم يكن مسجل دخول وحاول دخول مساحة العمل أو السوبر أدمن
  if (!user && (isWorkspaceRoute || isSuperAdminRoute)) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    return NextResponse.redirect(url);
  }

  // 2. حماية صارمة لمسار السوبر أدمن
  if (isSuperAdminRoute && user) {
    const superAdminEmail = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
    const userEmail = user.email?.trim().toLowerCase();
    const isConfirmed = Boolean(user.email_confirmed_at);

    if (!superAdminEmail || userEmail !== superAdminEmail || !isConfirmed) {
      const url = request.nextUrl.clone();
      url.pathname = '/workspace';
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}

export const config = {
  matcher: [
    '/workspace/:path*',
    '/super-admin/:path*',
  ],
};