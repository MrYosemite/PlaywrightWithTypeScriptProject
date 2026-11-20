import { Page } from '@playwright/test'

export class ProductPage {
    private readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async addToCart(): Promise<void> {
        const addToCartButton = this.page.locator('#add-to-cart')
        await addToCartButton.click()
    }
}