import { timingSafeEqual } from 'node:crypto';

const title = 'Ryohei &amp; Miyu | Wedding Day';
const description = '2026.12.06 SUN · FORTUNE GARDEN KYOTO。 当日の受付時間と会場へのアクセスをご案内します。';
const headers = {
  'Cache-Control': 'private, no-store',
  'Referrer-Policy': 'no-referrer',
  'X-Robots-Tag': 'noindex, nofollow',
};

function authorized(request) {
  const key = new URL(request.url).pathname.split('/').filter(Boolean).at(-1);
  const expected = process.env.WEDDING_INVITE_KEY;
  return Boolean(key && expected && Buffer.byteLength(key) === Buffer.byteLength(expected)
    && timingSafeEqual(Buffer.from(key), Buffer.from(expected)));
}

export function GET(request) {
  if (!authorized(request)) return new Response('Not found', { status: 404, headers });

  return new Response(`<!doctype html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta name="description" content="${description}">
<title>${title}</title>
<style>
body { margin:0; min-height:100svh; display:grid; place-items:center; text-align:center; background:#f8f5ef; color:#292526; font-family:Georgia,serif; }
main { padding:2rem; }
.date { font: 0.75rem system-ui,sans-serif; letter-spacing:0.17em; line-height:1.8; }
h1 { font-size:clamp(2.5rem,9vw,5rem); font-weight:400; margin:1.2rem 0 0.4rem; }
p { line-height:1.8; }
button { margin-top:1rem; background:#342c27; color:#fff; border:0; padding:1rem 1.8rem; font:inherit; cursor:pointer; }
</style>
</head>
<body><main>
<p class="date">2026.12.06 SUN · FORTUNE GARDEN KYOTO</p>
<h1>Ryohei &amp; Miyu</h1>
<p>Wedding Day</p>
<form method="post"><button type="submit">当日のご案内を見る</button></form>
</main></body></html>`, { headers: { ...headers, 'Content-Type': 'text/html; charset=utf-8' } });
}

export function POST(request) {
  if (!authorized(request)) return new Response('Not found', { status: 404, headers });
  const destination = process.env.WEDDING_GUIDE_URL;
  if (!destination) return new Response('Unavailable', { status: 503, headers });
  return new Response(null, { status: 303, headers: { ...headers, Location: destination } });
}
