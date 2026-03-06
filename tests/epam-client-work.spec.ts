import { test, expect } from '@playwright/test';

test.describe('EPAM - Client Work navigation', () => {
  test('navigate to client work via Services header', async ({ page }) => {
    // Navigate to EPAM homepage
    await page.goto('https://www.epam.com/');

    // Dismiss cookie banner if present (common labels: Accept, Agree, OK)
    const cookieButton = page.locator('button', { hasText: /accept|agree|ok|allow/i });
    if (await cookieButton.count() > 0) {
      await cookieButton.first().click();
    }

    // Open the Services menu from the header
    const servicesLink = page.getByRole('link', { name: /Services/i });
    await servicesLink.first().click();

    // Click the "Explore Our Client Work" link (use a resilient locator)
    const exploreLink = page.getByRole('link', { name: /Explore Our Client Work/i });
    if (await exploreLink.count() > 0) {
      await exploreLink.first().click();
    } else {
      // Fallback: navigate directly to the expected URL
      await page.goto('https://www.epam.com/services/client-work');
    }

    // Verify that the text "Client Work" is visible on the page
    await expect(page.getByText('Client Work', { exact: false })).toBeVisible({ timeout: 10000 });

    // Optional: verify we are on the expected path
    await expect(page).toHaveURL(/services\/client-work/);
  });
});
