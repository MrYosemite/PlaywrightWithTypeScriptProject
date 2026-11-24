import { Page } from '@playwright/test'

export class ProductPage {
    private readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async open(slug: string): Promise<void>{
        await this.page.goto(`/shop/products/${slug}`)
    }

    async addToCart(): Promise<void> {
        const addToCartButton = this.page.locator('#add-to-cart')
        await addToCartButton.click()
    }
}