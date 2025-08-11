import { expect, test } from '@playwright/test';

test.describe('Platform Smoke Test', () => {
  test('should load homepage successfully', async ({ page }) => {
    await page.goto('/');

    // Check if the body element is visible, indicating the page has rendered
    const body = page.locator('body');
    await expect(body).toBeVisible();

    // Optionally, you can also check that there are no console errors
    // This requires a bit more setup or listening to the 'console' event
    // For a basic smoke test, toBeVisible() on a core element is often enough.
  });
});
