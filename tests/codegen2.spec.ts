import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.locator('form').filter({ hasText: 'Enter Email/Mobile numberBy' }).getByRole('textbox').click();
  await page.getByRole('button', { name: '✕' }).click();
  await page.getByRole('link', { name: 'Electronics' }).click();
});