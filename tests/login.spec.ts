import { test, expect } from '@playwright/test';
import { getJsonData } from '../src/utils/readjson';

const users = getJsonData('src/data/users.json');

    // const users = [
    //   {role: 'FD', username: 'iamfd', url: '/frontdesk\/dashboard/'},
    //   {role: 'SUP', username: 'iamsup',  url: '/supervisor\/dashboard/'},
    //   {role: 'ENG', username: 'iameng', url: '/engineer\/dashboard/'},
    //   {role: 'QC', username: 'iamqc', url: '/qc\/dashboard/'},
    // ]

for(const user of users) {
  // console.log(`Testing login for ${user.role}: ${user.username}`);

  test(`Verify Login test for ${user.role}`, async ({ page }) => {
  await page.goto('http://phoenix.techwithjatin.com/sign-in');
  await page.getByRole('textbox', { name: 'Username' }).fill(user.username);
  await page.getByRole('textbox', { name: 'Password' }).fill('password');
  await page.getByRole('button', { name: 'Sign in' }).click();
  // await expect(page.locator('.flex').first()).toBeVisible();
  // await expect(page).toHaveURL(user.url);
  await expect(page).toHaveURL(new RegExp(user.url));
});

}

