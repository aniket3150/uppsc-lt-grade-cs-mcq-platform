// Vercel Routing Middleware — 365-Day Persistent Private Study Gate.
// Active ONLY when APP_ACCESS_PIN is configured in Vercel Environment Variables.
// Protects ALL routes, JSON chapter files (/data/*), /source-book.pdf, and /api/progress
// with an HMAC-SHA256 signed HttpOnly cookie lasting 365 days (no repeated daily logins!).

export const config = {
  matcher: ['/(.*)'],
};

const COOKIE_NAME = 'csprep_auth_v1';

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

function getCookie(cookieHeader: string | null, name: string): string | null {
  if (!cookieHeader) return null;
  for (const part of cookieHeader.split(';')) {
    const [k, ...rest] = part.trim().split('=');
    if (k === name) return decodeURIComponent(rest.join('='));
  }
  return null;
}

function renderLockScreenHtml(hasError: boolean): string {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CS Prep Pro — Private Study Unlock</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
    body { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, #081226 0%, #0F1E3D 55%, #1D4ED8 100%); color: #f8fafc; padding: 20px; }
    .card { width: 100%; max-width: 400px; background: rgba(15, 23, 42, 0.88); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.14); border-radius: 24px; padding: 32px 26px; box-shadow: 0 25px 60px rgba(0,0,0,0.45); }
    .badge { display: inline-block; padding: 4px 12px; border-radius: 999px; background: rgba(59,130,246,0.2); border: 1px solid rgba(96,165,250,0.35); color: #93c5fd; font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; margin-bottom: 14px; }
    h1 { font-size: 22px; font-weight: 800; margin-bottom: 8px; }
    p { font-size: 13px; color: #cbd5e1; line-height: 1.5; margin-bottom: 22px; }
    label { display: block; font-size: 12px; font-weight: 700; color: #94a3b8; margin-bottom: 8px; }
    input { width: 100%; padding: 13px 16px; border-radius: 14px; border: 1px solid rgba(148,163,184,0.35); background: rgba(255,255,255,0.08); color: #fff; font-size: 16px; letter-spacing: 0.12em; outline: none; margin-bottom: 14px; }
    input:focus { border-color: #60a5fa; box-shadow: 0 0 0 3px rgba(59,130,246,0.25); }
    button { width: 100%; padding: 13px; border-radius: 14px; border: none; background: #2563eb; color: #fff; font-size: 15px; font-weight: 700; cursor: pointer; transition: background 0.15s; }
    button:hover { background: #1d4ed8; }
    .err { background: rgba(220,38,38,0.2); border: 1px solid rgba(248,113,113,0.45); color: #fecaca; padding: 10px 12px; border-radius: 12px; font-size: 12px; margin-bottom: 14px; }
    .foot { margin-top: 16px; font-size: 11px; color: #94a3b8; text-align: center; }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">Private Personal Study</span>
    <h1>CS Prep Pro</h1>
    <p>Enter your personal access PIN once. This device will stay signed in automatically for <strong>1 full year</strong>.</p>
    ${hasError ? '<div class="err">Incorrect access PIN. Please try again.</div>' : ''}
    <form method="POST" action="/api/auth">
      <label for="pin">Personal Access PIN</label>
      <input id="pin" name="pin" type="password" autocomplete="current-password" placeholder="Enter PIN" required autofocus />
      <button type="submit">Unlock &amp; Stay Signed In (1 Year)</button>
    </form>
    <p class="foot">UPPSC LT Grade CS • Private Study Platform • Cloud Progress Sync Enabled</p>
  </div>
</body>
</html>`;
}

export default async function middleware(request: Request): Promise<Response | undefined> {
  const pin = process.env.APP_ACCESS_PIN?.trim();
  // If APP_ACCESS_PIN is not configured, pass through (Vercel Authentication or local dev handles access)
  if (!pin) return undefined;

  const url = new URL(request.url);
  // Allow auth login endpoint through
  if (url.pathname === '/api/auth') return undefined;

  const expected = await computeToken(pin);
  const actual = getCookie(request.headers.get('cookie'), COOKIE_NAME);

  if (actual && actual === expected) {
    return undefined; // Authorized — serve static files, PDF, JSON, and API seamlessly!
  }

  // Block unauthorized access to API / raw data / PDF directly with 401
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/data/') ||
    url.pathname.endsWith('.pdf') ||
    url.pathname.endsWith('.json')
  ) {
    return new Response(JSON.stringify({ error: 'Unauthorized — Private Study Platform' }), {
      status: 401,
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  }

  // Serve clean 1-time Unlock page
  const hasError = url.searchParams.get('err') === '1';
  return new Response(renderLockScreenHtml(hasError), {
    status: 401,
    headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' },
  });
}
