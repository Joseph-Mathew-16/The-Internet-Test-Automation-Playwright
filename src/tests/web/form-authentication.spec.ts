import { test, expect } from '@playwright/test';
import { HomePage } from '../../pages/home.page';
import { FormAuthenticationPage } from '../../pages/form-authentication.page';

test('Log in with valid credentials', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();
  await homePage.clickFormAuthenticationLink();

  const formAuthenticationPage = new FormAuthenticationPage(page);
  await formAuthenticationPage.enterUsername('tomsmith');
  await formAuthenticationPage.enterPassword('SuperSecretPassword!');
  await formAuthenticationPage.clickLoginButton();
  await formAuthenticationPage.expectFlashMessageText('You logged into a secure area!');
});
