const { readFile } = require('node:fs/promises');
const path = require('node:path');
const { test, expect } = require('@playwright/test');

test.use({ offline: true, serviceWorkers: 'block' });

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => route.abort());
  await page.setContent(await readFile(path.join(__dirname, 'fixtures', 'login.html'), 'utf8'));
});

test('submits the local form with generated dummy input', async ({ page }) => {
  const dummy = `fixture-${crypto.randomUUID()}`;
  await page.getByLabel('Username').fill(dummy);
  await page.getByLabel('Password').fill(dummy);
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByRole('status')).toHaveText('Demo submitted.');
  await expect(page.getByLabel('Password')).toHaveValue('');
  expect(page.url()).toBe('about:blank');
});

test('does not submit an empty form', async ({ page }) => {
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByRole('status')).toHaveText('Awaiting demo input.');
});
