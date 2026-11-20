import { test, expect } from '@playwright/test'
import { ProductPage } from '../pages/product.page'
import { CartPage } from '../pages/cart.page'
import { CartItem } from '../items/cart.item'

test('cart should be updated when adding a product', async ({ page }) => {
    await page.goto('/shop/products/wireless-mouse')
    const productPage = new ProductPage(page)
    productPage.addToCart()
    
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

    const productPage = new ProductPage(page)
    productPage.addToCart()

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

test.only('check objects', async ({ page }) => {
    await page.goto('/shop/products/wireless-mouse')

    const productPage = new ProductPage(page)
    await productPage.addToCart()

    const cartCount = page.locator('#cart-count')
    await expect(cartCount).toHaveText('1')
    await page.goto('/shop/cart')

    const cartPage: CartPage = new CartPage(page)
    const item: CartItem = cartPage.getItem('Wireless Mouse')
    const quantity = item.getQuantityInput()

    await expect(quantity).toHaveValue('1')

    await item.increaseAmount()
    await expect(quantity).toHaveValue('2')
    await item.decreaseAmount()
    await expect(quantity).toHaveValue('1')

    await expect(item.getDecreaseButton()).toBeDisabled()
})