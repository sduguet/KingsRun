// Vercel Routing Middleware : s'exécute sur le serveur AVANT l'envoi des pages.
// Remplace la vérification "if (!isset($_SESSION['username'])) header('Location: login')" des pages PHP :
// sans session valide, la sélection des niveaux, le jeu et le classement redirigent vers /login.

export const config = {
  matcher: ['/', '/index.html', '/game', '/game.html', '/ladder', '/ladder.html'],
};

const COOKIE = 'kr_session';

function base64urlToBytes(str) {
  const b64 = str.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(str.length / 4) * 4, '=');
  const bin = atob(b64);
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

function bytesToBase64url(bytes) {
  let bin = '';
  for (const b of new Uint8Array(bytes)) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// Même format que api/_lib/session.js : "<payload base64url>.<HMAC-SHA256 base64url>"
export async function hasValidSession(cookieHeader, secret) {
  if (!secret || secret.length < 16 || !cookieHeader) return false;

  const match = cookieHeader.split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  if (!match) return false;
  const [payload, sig] = match.slice(COOKIE.length + 1).split('.');
  if (!payload || !sig) return false;

  try {
    const key = await crypto.subtle.importKey(
      'raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'],
    );
    const expected = bytesToBase64url(await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload)));
    if (!timingSafeEqual(sig, expected)) return false;

    const data = JSON.parse(new TextDecoder().decode(base64urlToBytes(payload)));
    return typeof data.exp === 'number' && data.exp > Date.now() / 1000;
  } catch {
    return false;
  }
}

export default async function middleware(request) {
  const ok = await hasValidSession(request.headers.get('cookie'), process.env.SESSION_SECRET);
  if (ok) return; // session valide : la page est servie normalement

  return new Response(null, {
    status: 307,
    headers: { Location: new URL('/login', request.url).toString(), 'Cache-Control': 'no-store' },
  });
}
