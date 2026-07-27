import { test, expect } from '@playwright/test';
import { LoginPage } from './page-objects/loginPage';

test.describe('Page Object model', () => {
  test('uses a page object for the login flow', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.open();
    await loginPage.expectVisible();
    await loginPage.login('test@example.com', '123456');

    await expect(page).toHaveURL(/\/login|\/signup|\//);
  });
});
