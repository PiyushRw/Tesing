// @ts-check
import { test, expect } from '@playwright/test';

test('login-test', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');
  await page.fill('input[id="username"]', 'student');
  await page.fill('input[id="password"]', 'yohohox');
  await page.click('button[id="submit"]');
  const h1 = page.locator('h1[class="post-title"]');
  await expect(h1).toHaveText("Logged In Successfully");
});
