import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const pages = ['/', '/bulletin.html', '/calendar.html', '/contact.html', '/donate.html', '/visit.html', '/virtual_tour.html', '/news/'];

for (const path of pages) {
  test(`${path} has no WCAG A/AA violations`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(violations.map(v => `${v.id}: ${v.help} (${v.nodes.length})`)).toEqual([]);
  });
}
