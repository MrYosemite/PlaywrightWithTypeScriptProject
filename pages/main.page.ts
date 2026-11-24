import { Page, Locator } from '@playwright/test'

export class MainPage {

    private readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    getCartCount(): Locator {
        return this.page.locator('#cart-count')
    }
}