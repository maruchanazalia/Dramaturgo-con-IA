import { test, expect } from '@playwright/test';

test.describe('App smoke test', () => {
  test('shows the main app layout', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByTestId('trello-logo')).toBeVisible();
    await expect(page.getByTestId('board-list')).toBeVisible();
  });
});
