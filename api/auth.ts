// Vercel Serverless Function: Verifies APP_ACCESS_PIN and sets a 365-day signed HttpOnly cookie.

const COOKIE_NAME = 'csprep_auth_v1';
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

async function computeToken(pin: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    enc.encode(`csprep-private-hmac::${pin}`),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode('authorized-personal-study-v1'));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function POST(request: Request): Promise<Response> {
  const expectedPin = process.env.APP_ACCESS_PIN?.trim();
  if (!expectedPin) {
    return new Response(null, { status: 302, headers: { Location: '/' } });
  }

  let submittedPin = '';
  const ct = request.headers.get('content-type') || '';
  if (ct.includes('application/json')) {
    const body = (await request.json().catch(() => ({}))) as { pin?: string };
    submittedPin = String(body.pin || '').trim();
  } else {
    const form = await request.formData().catch(() => null);
    submittedPin = String(form?.get('pin') || '').trim();
  }

  if (!submittedPin || submittedPin !== expectedPin) {
    return new Response(null, {
      status: 302,
      headers: { Location: '/?err=1', 'Cache-Control': 'no-store' },
    });
  }

  const token = await computeToken(expectedPin);
  const cookie = `${COOKIE_NAME}=${token}; Path=/; Max-Age=${ONE_YEAR_SECONDS}; HttpOnly; Secure; SameSite=Lax`;

  return new Response(null, {
    status: 302,
    headers: {
      Location: '/',
      'Set-Cookie': cookie,
      'Cache-Control': 'no-store',
    },
  });
}

export async function DELETE(): Promise<Response> {
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Set-Cookie': `${COOKIE_NAME}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax`,
    },
  });
}
