import { test, expect } from '@playwright/test';

test.describe('EPAM header navigation', () => {
  test('navigate to EPAM and verify Client Work', async ({ page }) => {
    await page.goto('https://www.epam.com/');
    // Accept cookie banner if present
    const accept = page.locator('button:has-text("Accept All")');
    if ((await accept.count()) > 0) {
      await accept.first().click();
      await page.waitForTimeout(500);
    }
    // Click Services from header
    const services = page.locator('a[href="/services"]').first();
    await services.click();
    await page.waitForLoadState('domcontentloaded');
    // Click Explore Our Client Work
    const explore = page.locator('text=Explore Our Client Work');
    if ((await explore.count()) > 0) {
      await explore.first().click();
    } else {
      await page.locator('a[href="/services/client-work"]').first().click();
    }
    await page.waitForLoadState('domcontentloaded');
    await expect(page.locator('text=Client Work')).toBeVisible();
  });
});
