import { NextResponse, type NextRequest } from 'next/server';
import crypto from 'crypto';
import { createClient as createAdminClient } from '@supabase/supabase-js';

export async function POST(request: NextRequest) {
  try {
    const username = process.env.SHOPIER_OSN_USERNAME?.trim();
    const key = process.env.SHOPIER_OSN_KEY?.trim();

    if (!username || !key) {
      console.error('Shopier OSN env variables are missing');
      return new NextResponse('missing_config', { status: 500 });
    }

    const formData = await request.formData();
    const resBase64 = formData.get('res')?.toString() || '';
    const receivedHash = formData.get('hash')?.toString() || '';

    if (!resBase64 || !receivedHash) {
      return new NextResponse('missing_parameters', { status: 400 });
    }

    // التحقق الأمني من توقيع Shopier (HMAC-SHA256)
    const expectedHash = crypto
      .createHmac('sha256', key)
      .update(resBase64 + username)
      .digest('hex');

    const receivedBuf = Buffer.from(receivedHash, 'utf8');
    const expectedBuf = Buffer.from(expectedHash, 'utf8');

    if (
      receivedBuf.length !== expectedBuf.length ||
      !crypto.timingSafeEqual(receivedBuf, expectedBuf)
    ) {
      console.error('Invalid Shopier OSN signature');
      return new NextResponse('invalid_hash', { status: 401 });
    }

    // فك تشفير بيانات الطلب
    const decodedJson = Buffer.from(resBase64, 'base64').toString('utf8');
    const orderData = JSON.parse(decodedJson) as {
      email?: string;
      status?: string | number;
      orderid?: string;
    };

    const buyerEmail = orderData.email?.trim().toLowerCase();
    if (!buyerEmail) {
      return new NextResponse('missing_email', { status: 400 });
    }

    const supabaseAdmin = createAdminClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    // البحث عن صاحب المصنع عبر بريده الإلكتروني
    const { data: usersList, error: listError } =
      await supabaseAdmin.auth.admin.listUsers();

    if (listError) {
      console.error('Error listing users:', listError);
      return new NextResponse('server_error', { status: 500 });
    }

    const matchedAuthUser = usersList.users.find(
      (u) => u.email?.trim().toLowerCase() === buyerEmail
    );

    if (!matchedAuthUser) {
      console.warn(`Shopier payment received for unregistered email: ${buyerEmail}`);
      return new NextResponse('success', { status: 200 });
    }

    const { data: appUser } = await supabaseAdmin
      .from('users')
      .select('factory_id')
      .eq('id', matchedAuthUser.id)
      .single();

    if (!appUser?.factory_id) {
      console.warn(`No factory linked to user: ${buyerEmail}`);
      return new NextResponse('success', { status: 200 });
    }

    // تمديد الاشتراك 30 يوماً من الآن (أو من تاريخ الانتهاء الحالي إن كان لا يزال سارياً)
    const { data: factory } = await supabaseAdmin
      .from('factories')
      .select('trial_ends_at')
      .eq('id', appUser.factory_id)
      .single();

    const now = Date.now();
    const currentEnd = factory?.trial_ends_at
      ? new Date(factory.trial_ends_at).getTime()
      : 0;
    const baseTime = currentEnd > now ? currentEnd : now;
    const newEndsAt = new Date(baseTime + 30 * 24 * 60 * 60 * 1000).toISOString();

    const { error: updateError } = await supabaseAdmin
      .from('factories')
      .update({
        subscription_status: 'active',
        trial_ends_at: newEndsAt,
      })
      .eq('id', appUser.factory_id);

    if (updateError) {
      console.error('Error activating factory subscription:', updateError);
      return new NextResponse('db_error', { status: 500 });
    }

    // Shopier يتوقع رد نصي بكلمة success بالضبط
    return new NextResponse('success', { status: 200 });
  } catch (err) {
    console.error('Shopier webhook error:', err);
    return new NextResponse('error', { status: 500 });
  }
}