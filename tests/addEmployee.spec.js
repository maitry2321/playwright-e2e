import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { PimPage } from '../pages/pim.page';

test('Add Employee Flow', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const pimPage = new PimPage(page);

  await loginPage.goto();
  await loginPage.login('Admin', 'admin123');

  await expect(page).toHaveURL(/dashboard/);

  await pimPage.goToPIM();
  await pimPage.clickAdd();

  const first = 'User' + Date.now();
  const last = 'Test';

  await pimPage.addEmployee(first, last);
  await page.waitForTimeout(2000); // temporary

  await expect(pimPage.getToast())
    .toBeVisible({ timeout: 15000 });
});