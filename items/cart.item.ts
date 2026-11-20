import { Locator } from '@playwright/test'

export class CartItem{

    constructor(private readonly row: Locator) {}

    getQuantityInput():Locator {
        return this.row.getByTestId('line-qty')
    }

    async increaseAmount() {
        await this.row.getByTestId('line-qty-increase').click()
    }

    async decreaseAmount() {
        await this.row.getByTestId('line-qty-decrease').click()
    }
}