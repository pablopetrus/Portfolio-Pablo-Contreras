#!/usr/bin/env node
/**
 * Weekly Umami Analytics Report (local CLI summary, no emails or external services).
 *
 * Required environment variables:
 *   VITE_UMAMI_WEBSITE_ID  - Umami Website ID
 *   UMAMI_API_KEY          - Umami API Key (Bearer token)
 * Optional:
 *   UMAMI_API_URL          - Defaults to https://api.umami.is/v1
 */

const WEBSITE_ID = process.env.VITE_UMAMI_WEBSITE_ID;
const API_KEY = process.env.UMAMI_API_KEY;
const API_URL = (process.env.UMAMI_API_URL || 'https://api.umami.is/v1').replace(/\/+$/, '');

if (!WEBSITE_ID || !API_KEY) {
  console.error('Missing required environment variables:');
  if (!WEBSITE_ID) console.error('  - VITE_UMAMI_WEBSITE_ID');
  if (!API_KEY) console.error('  - UMAMI_API_KEY');
  console.error('\nSet them in your environment or .env.local before running this script.');
  process.exit(1);
}

const endAt = Date.now();
const startAt = endAt - 7 * 24 * 60 * 60 * 1000;

async function umamiGet(path, params = {}) {
  const url = new URL(`${API_URL}${path}`);
  for (const [k, v] of Object.entries(params)) {
    url.searchParams.set(k, String(v));
  }
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      Accept: 'application/json',
    },
  });
  if (!res.ok) {
    throw new Error(`Umami API ${res.status} ${res.statusText} on ${path}`);
  }
  return res.json();
}

async function main() {
  const range = { startAt, endAt };

  const [stats, topPages, events] = await Promise.all([
    umamiGet(`/websites/${WEBSITE_ID}/stats`, range),
    umamiGet(`/websites/${WEBSITE_ID}/metrics`, { ...range, type: 'url', limit: 10 }),
    umamiGet(`/websites/${WEBSITE_ID}/metrics`, { ...range, type: 'event', limit: 20 }),
  ]);

  console.log('=== Weekly Umami Analytics Report (Last 7 Days) ===');
  console.log(`Period: ${new Date(startAt).toISOString()} -> ${new Date(endAt).toISOString()}\n`);

  console.log('Summary:');
  console.log(`  Visitors:  ${stats.visitors?.value ?? stats.visitors ?? 0}`);
  console.log(`  Pageviews: ${stats.pageviews?.value ?? stats.pageviews ?? 0}`);
  console.log(`  Visits:    ${stats.visits?.value ?? stats.visits ?? 0}\n`);

  console.log('Top Pages:');
  if (Array.isArray(topPages) && topPages.length > 0) {
    for (const p of topPages) {
      console.log(`  ${String(p.y ?? 0).padStart(6)}  ${p.x}`);
    }
  } else {
    console.log('  (no pageview data)');
  }

  console.log('\nEvents:');
  if (Array.isArray(events) && events.length > 0) {
    for (const e of events) {
      console.log(`  ${String(e.y ?? 0).padStart(6)}  ${e.x}`);
    }
  } else {
    console.log('  (no event data)');
  }
}

main().catch((err) => {
  console.error('Report failed:', err.message);
  process.exit(1);
});
