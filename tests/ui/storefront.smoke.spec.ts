import { test, expect } from '@playwright/test';

test('has sign in link', async ({ page }) => {
    await page.goto('/');
    const signInLink = page.getByRole('link', { name: 'Sign in' });
    await expect(signInLink).toBeVisible();
})