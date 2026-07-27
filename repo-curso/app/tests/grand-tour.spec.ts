import { test, expect } from '@playwright/test';

test.describe('Grand tour', () => {
  test('navigates through the main app flow', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByTestId('trello-logo')).toBeVisible();
    await page.getByRole('link', { name: /log in/i }).first().click();

    await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible();
    await page.goto('/signup');
    await expect(page.getByRole('heading', { name: 'Create a new account' })).toBeVisible();

    await page.goto('/pricing');
    await expect(page.getByRole('heading', { name: 'Pricing Plan' })).toBeVisible();
  });
});
