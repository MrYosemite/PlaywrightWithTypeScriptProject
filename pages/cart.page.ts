import { Page, Locator } from '@playwright/test'
import { CartItem } from '../items/cart.item'

export class CartPage {

    private readonly page: Page
    

    constructor(page: Page) {
        this.page = page
    }

    async open(): Promise<void> {
        this.page.goto('/shop/cart')
    }

    getItem(productName: string): CartItem {
        const row = this.page.getByTestId('cart-line').filter({
            has: this.page.getByRole('link', { name: productName, exact: true }),
    })

    return new CartItem(row)
    }

    getAllItems(): Promise<Locator[]> {
        return this.page.getByTestId('cart-line').all()
    }
}