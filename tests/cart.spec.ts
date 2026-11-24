import { test, expect } from '../fixtures/shoplab.fixture'
import { ProductPage } from '../pages/product.page'
import { CartPage } from '../pages/cart.page'
import { CartItem } from '../items/cart.item'
import { WIRELESS_MOUSE } from '../test-data/products'

test('cart should be updated when adding a product', async ({ mainPage, productPage, cartPage }) => {

    await productPage.open(WIRELESS_MOUSE.slug)
    await productPage.addToCart()

    const cartCount = mainPage.getCartCount()
    await expect(cartCount).toHaveText('1')

    await cartPage.open()

    const mouse: CartItem = cartPage.getItem(WIRELESS_MOUSE.name)
    await expect(mouse.getRow()).toBeVisible()

    const quantity = mouse.getQuantityInput()
    await expect(quantity).toHaveValue('1')
})

test('should be able to increase and decrease ammount of item in cart', async ({ page, mainPage, productPage, cartPage }) => {
    await productPage.open(WIRELESS_MOUSE.slug)
    await productPage.addToCart()

    const cartCount = mainPage.getCartCount()
    await expect(cartCount).toHaveText('1')

    await cartPage.open()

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

test('shopper can change cart quantity but cannot decrease below one', async ({ cartPageWithMouse }) => {


    const item: CartItem = cartPageWithMouse.getItem(WIRELESS_MOUSE.name)
    const quantity = item.getQuantityInput()

    await expect(quantity).toHaveValue('1')

    await item.increaseAmount()
    await expect(quantity).toHaveValue('2')
    await item.decreaseAmount()
    await expect(quantity).toHaveValue('1')

    await expect(item.getDecreaseButton()).toBeDisabled()
})

test('increased cart quantity survives a reload', async ({ page, cartPageWithMouse }) => {


    const cartCount = page.locator('#cart-count')

    const item: CartItem = cartPageWithMouse.getItem(WIRELESS_MOUSE.name)
    const quantity = item.getQuantityInput()

    await expect(quantity).toHaveValue('1')

    // const saveResponsePromise = page.waitForResponse(response =>
    // response.request().method() === 'PATCH' &&
    // new URL(response.url()).pathname.startsWith('/api/cart/items/')
    // )

    await item.increaseAmount()
    await expect(quantity).toHaveValue('2')
    await expect(cartCount).toHaveText('2')

    // const saveResponse = await saveResponsePromise
    // expect(saveResponse.ok()).toBe(true)

    await page.reload()
    await expect(quantity).toHaveValue('2')
})

test('quantity after a rejected save', async ({ page, mainPage, cartPageWithMouse }) => {

    const cartCount = mainPage.getCartCount()

    const item: CartItem = cartPageWithMouse.getItem(WIRELESS_MOUSE.name)
    const quantity = item.getQuantityInput()

    await expect(quantity).toHaveValue('1')

    await page.route('**/api/cart/items/*', async route => {
        if (route.request().method() === 'PATCH') {
            await route.fulfill({
                status: 500,
                json: { message: 'Could not save the quantity' },
            })
            return
        }

        await route.continue()
    })

    await item.increaseAmount()
    await expect(item.getQuantityError()).toBeVisible()
    await expect(quantity).toHaveValue('1')
    await expect(cartCount).toHaveText('1')

    await page.reload()
    await expect(quantity).toHaveValue('1')
})

