import { test as base } from '@playwright/test';
import { LoginPage } from './page-objects/loginPage';

export const test = base.extend({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },
});

export const expect = test.expect;
