import http from 'k6/http';
import { check, sleep } from 'k6';
import { Rate } from 'k6/metrics';

// Target: production voter app (https://voter.rizzz.dev)
// Default: peak 500 VUs, 5 minute total test duration, thresholds: error rate < 5%, p95 < 500ms.
// Override via -e PEAK_VUS=50 -e RAMP_UP=30s -e HOLD=1m -e RAMP_DOWN=30s for a smaller staged run.
const BASE_URL = __ENV.TARGET_URL || 'https://voter.rizzz.dev';
const PEAK_VUS = Number(__ENV.PEAK_VUS || 500);
const RAMP_UP = __ENV.RAMP_UP || '1m';
const HOLD = __ENV.HOLD || '3m';
const RAMP_DOWN = __ENV.RAMP_DOWN || '1m';

const errorRate = new Rate('errors');

export const options = {
  scenarios: {
    peak_load: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: RAMP_UP, target: PEAK_VUS }, // ramp-up to peak
        { duration: HOLD, target: PEAK_VUS }, // sustain peak load
        { duration: RAMP_DOWN, target: 0 } // ramp-down
      ],
      gracefulRampDown: '30s'
    }
  },
  thresholds: {
    http_req_failed: ['rate<0.05'], // error rate < 5%
    http_req_duration: ['p(95)<500'], // p95 latency < 500ms
    errors: ['rate<0.05']
  }
};

export default function () {
  const res = http.get(BASE_URL, {
    tags: { name: 'homepage' },
    redirects: 5
  });

  const ok = check(res, {
    'status is 200 or 3xx': (r) => r.status >= 200 && r.status < 400,
    'response time < 500ms': (r) => r.timings.duration < 500
  });

  errorRate.add(!ok);

  sleep(1);
}

export function handleSummary(data) {
  const errorRatePct = (data.metrics.http_req_failed.values.rate * 100).toFixed(2);
  const p95 = data.metrics.http_req_duration.values['p(95)'].toFixed(2);

  const passed = errorRatePct < 5 && p95 < 500;

  console.log('\n========== HASIL LOAD TEST ==========');
  console.log(`Target        : ${BASE_URL}`);
  console.log(`Peak VUs      : ${PEAK_VUS}`);
  console.log(`Total Requests: ${data.metrics.http_reqs.values.count}`);
  console.log(`Error Rate    : ${errorRatePct}% (target: < 5%)`);
  console.log(`p95 Latency   : ${p95}ms (target: < 500ms)`);
  console.log(`Status        : ${passed ? '✅ LULUS' : '❌ GAGAL'}`);
  console.log('======================================\n');

  return {
    stdout: JSON.stringify(data, null, 2),
    'scripts/k6-load-test-summary.json': JSON.stringify(data, null, 2)
  };
}
