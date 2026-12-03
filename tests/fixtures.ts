// Shared Playwright fixtures. The analytics script is answered here for every test: a check is not
// a visit, and a slow analytics host must not hold up a page's load event (a deferred script
// delays it), which made page.goto time out on unrelated pages in the main run of #189.
import { test as base, expect } from '@playwright/test';

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.route('https://analytics.pixari.dev/**', (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }));
    await use(page);
  },
});

export { expect };
