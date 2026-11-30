// Cloudflare Worker: keeps the Wheel-Size API key off the website.
// Setup: wrangler secret put WHEELSIZE_KEY   (and set ALLOWED_ORIGIN to your site, e.g. https://nazkar13.co.za)
// Verify endpoint paths and the response shape against https://api.wheel-size.com/v2/swagger/ before going live.
// Only /v2/search/by_model/ is confirmed in the docs I checked; /makes/ and /models/ are the expected v2 paths.

const ROUTES = {
  '/api/makes': '/v2/makes/',
  '/api/models': '/v2/models/',
  '/api/fitment': '/v2/search/by_model/',
};
const PARAMS = ['make', 'model', 'year', 'region', 'modification', 'generation'];

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    const path = ROUTES[u.pathname];
    const cors = {
      'access-control-allow-origin': env.ALLOWED_ORIGIN || 'https://nazkar13.co.za',
      'content-type': 'application/json',
    };
    if (!path) return new Response('{"error":"not found"}', { status: 404, headers: cors });

    const target = new URL('https://api.wheel-size.com' + path);
    for (const k of PARAMS) if (u.searchParams.get(k)) target.searchParams.set(k, u.searchParams.get(k));
    target.searchParams.set('user_key', env.WHEELSIZE_KEY); // secret, never sent to the browser

    // Cache for a day so repeat searches don't burn your daily API hits.
    const r = await fetch(target, { cf: { cacheTtl: 86400, cacheEverything: true } });
    const data = await r.json();

    // For /api/fitment, flatten to { sizes: ["205/55R16", ...] } so the site can match against stock.
    // The exact field names below must be confirmed against a real API response.
    if (u.pathname === '/api/fitment' && data && Array.isArray(data.data)) {
      const sizes = new Set();
      for (const v of data.data)
        for (const w of v.wheels || [])
          for (const ax of [w.front, w.rear])
            if (ax && ax.tire) sizes.add(String(ax.tire).split(' ')[0]);
      return new Response(JSON.stringify({ sizes: [...sizes] }), { status: 200, headers: cors });
    }
    return new Response(JSON.stringify(data), { status: r.status, headers: cors });
  },
};
