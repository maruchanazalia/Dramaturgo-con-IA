import { test, expect } from './fixtures';

test('uses a shared fixture for login page', async ({ loginPage }) => {
  await loginPage.open();
  await loginPage.expectVisible();
  await expect(loginPage).toBeDefined();
});
