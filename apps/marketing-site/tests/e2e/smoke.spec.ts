import { expect, test } from '@playwright/test';

test.describe('Marketing Site Smoke Test', () => {
  test('should load homepage successfully', async ({ page }) => {
    await page.goto('/');

    // Check if the body element is visible, indicating the page has rendered
    const body = page.locator('body');
    await expect(body).toBeVisible();
  });
});
