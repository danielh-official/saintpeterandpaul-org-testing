import { test, expect, chromium } from '@playwright/test';
import lighthouse from 'lighthouse';
import { pages } from './pages';

// ponytail: one threshold for all categories; split per category if 90 proves wrong for performance.
const MIN_SCORE = 90;

// Where an audit points: element selectors, else resource/script URLs. Metric audits (FCP, LCP...) point nowhere.
function culprits(details: any): string[] {
  return (details?.items ?? []).flatMap((i: any) =>
    i.value?.items ? culprits(i.value) : [i.node?.selector ?? i.source?.url ?? i.url].filter(Boolean));
}

for (const path of pages) {
  test(`${path} Lighthouse scores >= ${MIN_SCORE}`, async ({ baseURL }, testInfo) => {
    test.setTimeout(120_000);
    const port = 9222 + testInfo.workerIndex;
    const browser = await chromium.launch({ args: [`--remote-debugging-port=${port}`] });
    try {
      const result = await lighthouse(new URL(path, baseURL).href, {
        port, output: 'html', logLevel: 'error',
        // ponytail: dev is noindexed on purpose; drop this skip once the tests point at the live site.
        skipAudits: ['is-crawlable'],
      });
      const lhr = result!.lhr;
      await testInfo.attach('lighthouse.html', { body: result!.report as string, contentType: 'text/html' });

      const failing = Object.values(lhr.categories)
        .filter(c => Math.round((c.score ?? 0) * 100) < MIN_SCORE)
        .map(c => {
          const audits = c.auditRefs
            .filter(r => r.weight > 0 && (lhr.audits[r.id].score ?? 1) < 0.9)
            .map(r => {
              const audit = lhr.audits[r.id];
              const items = [...new Set(culprits(audit.details))];
              return [audit.id, ...items.map((i: string) => `    ${i}`)].join('\n');
            });
          return `${c.id} ${Math.round((c.score ?? 0) * 100)}:\n  ${audits.join('\n  ')}`;
        });
      expect(failing).toEqual([]);
    } finally {
      await browser.close();
    }
  });
}
