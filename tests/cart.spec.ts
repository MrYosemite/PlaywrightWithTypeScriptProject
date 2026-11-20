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
    await expect(quantity).toHaveValue('2')
})

test('should be able to increase and decrease ammount of item in cart', async ({ page }) => {
    await page.goto('/shop/products/wireless-mouse')
    const addToCartButton = page.locator('#add-to-cart')
    await addToCartButton.click()

    const cartCount = page.locator('#cart-count')
    await expect(cartCount).toHaveText('1')

    await page.goto('/shop/cart')

    const itemsAmount = page.getByTestId('line-qty')
    await expect(itemsAmount).toHaveValue('1')

    const addButton = page.getByTestId('line-qty-increase')
    await addButton.click()
    await expect(itemsAmount).toHaveValue('2')

    const decreaseButton = page.getByTestId('line-qty-decrease')
    await decreaseButton.click()
    await expect(itemsAmount).toHaveValue('1')
    await expect(decreaseButton).toBeDisabled()
})