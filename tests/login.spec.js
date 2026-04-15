import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { loginData } from '../utils/testData';

test.describe('Login Tests', () => {

  loginData.forEach((data, index) => {

    test(`Login ${index + 1} - ${data.user || 'empty'}`, async ({ page }) => {
      const loginPage = new LoginPage(page);

      await loginPage.goto();
      await loginPage.login(data.user, data.pass);

      if (data.valid) {
        await page.waitForLoadState('networkidle');
        await expect(page).toHaveURL(/dashboard/);
      } else {
        if (!data.user || !data.pass) {
          await expect(page.locator('.oxd-input-field-error-message'))
            .toBeVisible();
        } else {
            await expect(page.getByText('Invalid credentials'))
            .toBeVisible({ timeout: 10000 });
        }
      }
    });

  });

});