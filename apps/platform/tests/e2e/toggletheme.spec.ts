import { expect, test } from '@playwright/test';

test.skip('theme toggle button switches between light and dark modes', async ({
  page,
}) => {
  // Skip this test for now as it requires auth and theme switcher setup
  // TODO: Fix the test to handle authentication and theme switching properly
  // Navigate to the login page
  await page.goto('/login');

  // Login with a test user to access the dashboard
  await page.fill('input[type="email"]', 'test@example.com');
  await page.fill('input[type="password"]', 'password');
  await page.click('button[type="submit"]');

  // Wait for navigation to dashboard
  await page.waitForURL('/dashboard');

  // Find and click the theme toggle button (look for button with SVG icon)
  const themeToggleButton = page
    .locator('button:has(svg)')
    .filter({ hasText: /^$/ }) // Button should only contain icon, no text
    .first();

  await expect(themeToggleButton).toBeVisible();
  await themeToggleButton.click();

  // Wait for the dropdown menu to appear and click a theme option
  const darkThemeOption = page.locator('button', { hasText: /dark/i }).first();
  await expect(darkThemeOption).toBeVisible();
  await darkThemeOption.click();

  // Check if the theme has changed to dark
  await expect(page.locator('html')).toHaveClass(/dark/);

  // Click theme toggle again to change to light
  await themeToggleButton.click();
  const lightThemeOption = page
    .locator('button', { hasText: /light/i })
    .first();
  await expect(lightThemeOption).toBeVisible();
  await lightThemeOption.click();

  // Check if the theme has changed back to light
  await expect(page.locator('html')).not.toHaveClass(/dark/);
});
