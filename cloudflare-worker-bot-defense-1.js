// bot-defense-1 — Cloudflare Worker in front of the paddle database's data endpoints.
// Live at: https://bot-defense-1.johnkewpickleball.workers.dev/
//
// NOT auto-deployed. This file is a reference copy for version history/diffing only — to
// actually ship a change: Cloudflare dashboard > Workers & Pages > bot-defense-1 > Edit code >
// select all > paste this file's contents > Save > Deploy > Manage deployments > New Version.
// Requires the APPS_SCRIPT_URL environment variable to already be set (Settings > Variables).
//
// Three jobs:
//  1. CSV proxy (GET) — fetches the three published Google Sheet CSVs server-side and returns
//     them, so the raw Sheet URLs never appear in the site's page source. Edge-cached.
//  2. YouTube feed proxy (GET /youtube) — fetches the channel's RSS feed server-side and returns
//     it CORS-enabled + edge-cached, so the homepage "Latest Videos" column can read it from the
//     browser (YouTube's feed sends no CORS headers, so a page can't fetch it directly).
//  3. Stats/votes proxy (POST) — forwards view/labadd/vote/starvote calls to the Apps Script
//     backend, stamping the real Cloudflare-verified client IP onto the payload.

// '/csv/surface' (the retired transposed sheet, one column per paddle) was renamed to
// '/csv/curves' on 2026-09-11 -- see CONSTANTS.md. This is deliberately not a bare URL swap:
// the new URL is a DIFFERENT SHAPE (one row per paddle-test, not one column per paddle), and
// the route name changed too so nothing downstream can mistake this for still serving the old
// shape. paddle-comparison-lab.html already calls WORKER_BASE+'/csv/curves' expecting exactly
// this route+shape (it previously 404'd here and silently fell back to a direct client-side
// fetch of the Curves sheet -- this route now actually serves it, cached, through the proxy).
const CSV_SOURCES = {
  '/csv/paddles': 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSxXXe0qvh94nPoU20S7OSp8yw9tHF4f4VpfNH_fneBhKSSOxvvrQ9lPGwgcNa_OS9OuWTZzaDyZWiZ/pub?gid=2033969235&single=true&output=csv',
  '/csv/curves':  'https://docs.google.com/spreadsheets/d/1xet-q5iP5Mvs-kk8acsxRsMCrBOPQ8_DevpVjiUzll4/gviz/tq?tqx=out:csv&sheet=Curves',
  '/csv/feel':    'https://docs.google.com/spreadsheets/d/1QEAK3G59VBq4uYIh73fqc59fbdbZiqo-8uIfrf4qACI/gviz/tq?tqx=out:csv',
};
const CACHE_SECONDS = 60;

// YouTube channel RSS feed (latest ~15 uploads). channel_id for @johnkewpickleball.
const YT_FEED = 'https://www.youtube.com/feeds/videos.xml?channel_id=UCIZfb6Kaorky0xrb_v7Yt4g';
const YT_CACHE_SECONDS = 1800;   // 30 min — plenty fresh for a "latest videos" strip

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    // ---- 1) CSV proxy ----
    if (request.method === 'GET' && CSV_SOURCES[url.pathname]) {
      const cache = caches.default;
      const cacheKey = new Request(url.toString(), request);
      const cached = await cache.match(cacheKey);
      if (cached) return cached;

      const upstream = await fetch(CSV_SOURCES[url.pathname]);
      const body = await upstream.text();
      const resp = new Response(body, {
        status: upstream.status,
        headers: {
          'Content-Type': 'text/csv; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': `public, max-age=${CACHE_SECONDS}`,
        },
      });
      if (upstream.ok) ctx.waitUntil(cache.put(cacheKey, resp.clone()));
      return resp;
    }

    // ---- 2) YouTube feed proxy ----
    if (request.method === 'GET' && url.pathname === '/youtube') {
      const cache = caches.default;
      const cacheKey = new Request(url.toString(), request);
      const cached = await cache.match(cacheKey);
      if (cached) return cached;

      const upstream = await fetch(YT_FEED, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; JohnKewPickleball/1.0; +https://www.johnkewpickleball.com)' },
      });
      const body = await upstream.text();
      const resp = new Response(body, {
        status: upstream.status,
        headers: {
          'Content-Type': 'application/xml; charset=utf-8',
          'Access-Control-Allow-Origin': '*',
          'Cache-Control': `public, max-age=${YT_CACHE_SECONDS}`,
        },
      });
      if (upstream.ok) ctx.waitUntil(cache.put(cacheKey, resp.clone()));
      return resp;
    }

    // ---- 3) Stats/votes proxy (unchanged) ----
    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405 });
    }
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    let payload;
    try { payload = await request.json(); }
    catch (e) { return new Response(JSON.stringify({ ok:false, error:'bad json' }), { status:400 }); }

    payload.ip = ip; // real, server-verified — the client can't spoof or omit this

    const BLOCKED_IPS = new Set([ /* '1.2.3.4', */ ]);
    if (BLOCKED_IPS.has(ip)) {
      return new Response(JSON.stringify({ ok:false, error:'blocked' }), { status:403 });
    }

    const upstream = await fetch(env.APPS_SCRIPT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });
    return new Response(await upstream.text(), { status: upstream.status });
  }
};
