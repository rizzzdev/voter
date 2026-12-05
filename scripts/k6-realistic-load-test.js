import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

// Realistic-traffic variant of k6-load-test.js.
//
// The original script had each VU hammer the homepage once a second, nonstop, for the whole
// test — that's a worst-case STRESS test (simulates everyone continuously reloading), not a
// simulation of how real voters actually browse: they load a page (which triggers a short burst
// of near-simultaneous asset requests — HTML + CSS + JS + images, capped here at 5 total), then
// spend several seconds actually reading before doing anything else.
//
// This script models that: each iteration is one realistic "page visit" — a burst of at most
// 5 requests (1 document + up to 4 real static assets, discovered from the live page at test
// start), then a randomized human think-time before the next visit. A VU never exceeds 5
// requests within any 1-second window, by construction.
const BASE_URL = __ENV.TARGET_URL || 'https://voter.rizzz.dev';
const PEAK_VUS = Number(__ENV.PEAK_VUS || 500);
const RAMP_UP = __ENV.RAMP_UP || '1m';
const HOLD = __ENV.HOLD || '3m';
const RAMP_DOWN = __ENV.RAMP_DOWN || '1m';
const MIN_THINK_SECONDS = Number(__ENV.MIN_THINK_SECONDS || 3);
const MAX_THINK_SECONDS = Number(__ENV.MAX_THINK_SECONDS || 10);
const MAX_ASSETS_PER_VISIT = 4; // + 1 document request = 5 total per visit, per the 5 req/s cap

const errorRate = new Rate('errors');

export const options = {
  scenarios: {
    realistic_traffic: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: RAMP_UP, target: PEAK_VUS },
        { duration: HOLD, target: PEAK_VUS },
        { duration: RAMP_DOWN, target: 0 }
      ],
      gracefulRampDown: '30s'
    }
  },
  thresholds: {
    // Scoped to the document request only — static assets are a different (much cheaper)
    // concern and would otherwise dilute the signal we actually care about: SSR render time.
    'http_req_duration{name:document}': ['p(95)<500'],
    'http_req_failed{name:document}': ['rate<0.05'],
    errors: ['rate<0.05']
  }
};

// k6's JS runtime has no built-in `URL` global, so resolve relative paths against the origin by hand.
function toAbsoluteUrl(path, origin) {
  if (path.startsWith('./')) return `${origin}/${path.slice(2)}`;
  if (path.startsWith('/')) return `${origin}${path}`;
  return `${origin}/${path}`;
}

// Extracts same-origin static asset URLs referenced by the page, so the simulated "browser
// burst" hits real CSS/JS/image files rather than fabricated ones.
function extractAssetUrls(html, origin) {
  const matches = [...html.matchAll(/(?:href|src)="([^"]+\.(?:css|js|woff2?|png|jpe?g|svg))"/g)];
  const urls = matches
    .map((match) => match[1])
    .filter((path) => !path.startsWith('http') && !path.startsWith('//')) // same-origin only
    .map((path) => toAbsoluteUrl(path, origin));
  return [...new Set(urls)];
}

export function setup() {
  const origin = BASE_URL.replace(/\/$/, '');
  const res = http.get(BASE_URL);
  const assetUrls = extractAssetUrls(res.body, origin);
  console.log(`Discovered ${assetUrls.length} static asset(s) for the page-load burst.`);
  return { assetUrls };
}

export default function (data) {
  // One "page visit" = 1 document request + up to 4 asset requests, fired back-to-back like a
  // real browser loading a page — capped at 5 total requests for this action.
  const documentRes = http.get(BASE_URL, { tags: { name: 'document' } });
  const documentOk = check(documentRes, {
    'document status is 200 or 3xx': (r) => r.status >= 200 && r.status < 400,
    'document response time < 500ms': (r) => r.timings.duration < 500
  });
  errorRate.add(!documentOk);

  const assetsToFetch = data.assetUrls.slice(0, MAX_ASSETS_PER_VISIT);
  for (const assetUrl of assetsToFetch) {
    http.get(assetUrl, { tags: { name: 'asset' } });
  }

  // Realistic human think-time before the next page visit — this is what actually keeps a VU
  // well under 5 req/s on average, not just the burst cap alone.
  const thinkTime = MIN_THINK_SECONDS + Math.random() * (MAX_THINK_SECONDS - MIN_THINK_SECONDS);
  sleep(thinkTime);
}

export function handleSummary(data) {
  const docDuration = data.metrics['http_req_duration{name:document}']?.values;
  const docFailed = data.metrics['http_req_failed{name:document}']?.values;
  const totalRequests = data.metrics.http_reqs?.values?.count ?? 0;

  const errorRatePct = ((docFailed?.rate ?? 0) * 100).toFixed(2);
  const p95 = (docDuration?.['p(95)'] ?? 0).toFixed(2);
  const passed = Number(errorRatePct) < 5 && Number(p95) < 500;

  console.log('\n========== HASIL LOAD TEST (REALISTIC TRAFFIC) ==========');
  console.log(`Target            : ${BASE_URL}`);
  console.log(`Peak VUs          : ${PEAK_VUS}`);
  console.log(`Think-time/visit  : ${MIN_THINK_SECONDS}-${MAX_THINK_SECONDS}s`);
  console.log(`Total Requests    : ${totalRequests} (document + asset burst combined)`);
  console.log(`Error Rate (doc)  : ${errorRatePct}% (target: < 5%)`);
  console.log(`p95 Latency (doc) : ${p95}ms (target: < 500ms)`);
  console.log(`Status            : ${passed ? '✅ LULUS' : '❌ GAGAL'}`);
  console.log('===========================================================\n');

  return {
    stdout: JSON.stringify(data, null, 2),
    'scripts/k6-realistic-load-test-summary.json': JSON.stringify(data, null, 2)
  };
}
