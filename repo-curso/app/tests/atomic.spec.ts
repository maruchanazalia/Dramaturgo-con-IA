import { test, expect } from '@playwright/test';

test.describe('Atomic tests', () => {
  test('shows the home page layout', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByTestId('trello-logo')).toBeVisible();
    await expect(page.getByTestId('board-list')).toBeVisible();
  });

  test('shows the login form', async ({ page }) => {
    await page.goto('/login');

    await expect(page.getByRole('heading', { name: 'Welcome back!' })).toBeVisible();
    await expect(page.getByTestId('login-email')).toBeVisible();
    await expect(page.getByTestId('login-password')).toBeVisible();
  });

  test('shows the signup form', async ({ page }) => {
    await page.goto('/signup');

    await expect(page.getByRole('heading', { name: 'Create a new account' })).toBeVisible();
    await expect(page.getByTestId('signup-email')).toBeVisible();
    await expect(page.getByTestId('signup-password')).toBeVisible();
  });
});
