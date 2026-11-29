import { test as base, expect } from '@playwright/test'
import { CartPage } from '../pages/cart.page'
import { ProductPage } from '../pages/product.page'
import { MainPage } from '../pages/main.page'
import { CartApi, type AddItemResponses } from '../api/cart.api'
import { WIRELESS_MOUSE } from '../test-data/products'

export const test = base.extend<{
    cartPage: CartPage
    productPage: ProductPage
    cartPageWithMouse: CartPage
    mainPage: MainPage
}>({
    mainPage: async ({ page }, use) => {
        const mainPage = new MainPage(page)
        await use(mainPage)
    },
    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page)
        await use(cartPage)
    },
    productPage: async ({ page }, use) => {
        const productPage = new ProductPage(page)
        await use(productPage)
    },
    cartPageWithMouse: async ({ page, cartPage }, use) => {
        const cartApi = new CartApi(page.request)
        const response = await cartApi.addItem({ productId: WIRELESS_MOUSE.id, quantity: 1 })
        expect(response.status()).toBe(201)
        const responseBody: AddItemResponses[201] = await response.json()
        expect(responseBody.count).toBe(1)
        expect(responseBody.items).toMatchObject([
            { productId: WIRELESS_MOUSE.id, name: WIRELESS_MOUSE.name, quantity: 1 },
        ])
        await cartPage.open()
        await use(cartPage)
    }
})

export { expect } from '@playwright/test'
