import { test, expect } from '@playwright/test'

test('cart should be updated when adding a product', async ({ page }) => {
    await page.goto('/shop/products/wireless-mouse')
    const addToCartButton = page.locator('#add-to-cart')
    await addToCartButton.click()
    
    const cartCount = page.locator('#cart-count')
    await expect(cartCount).toHaveText('1')
    
    await page.goto('/shop/cart')

    const mouseRow = page.getByTestId('cart-line').filter({ hasText: 'Wireless Mouse' })
    await expect(mouseRow).toBeVisible()

    const quantity = mouseRow.getByLabel('Quantity for Wireless Mouse')
    await expect(quantity).toHaveValue('1')
})