import { Locator } from '@playwright/test'

export class CartItem {

    constructor(private readonly row: Locator) { }

    getRow(): Locator {
        return this.row
    }

    productLink(): Locator {
        return this.row.getByTestId('line-name')
    }

    saveForLaterButton(): Locator {
        return this.row.getByTestId('wishlist-toggle')
    }

    getQuantityInput(): Locator {
        return this.row.getByTestId('line-qty')
    }

    async increaseAmount() {
        const increaseButton = this.increaseButton()
        await increaseButton.click()
    }

    async decreaseAmount() {
        const decreaseButton = this.decreaseButton()
        await decreaseButton.click()
    }

    private increaseButton(): Locator {
        return this.row.getByTestId('line-qty-increase')
    }

    decreaseButton(): Locator {
        return this.row.getByTestId('line-qty-decrease')
    }

    quantityError(): Locator {
        return this.row.getByTestId('line-error')
    }

    removeButton(): Locator {
        return this.row.getByTestId('remove-line')
    }
}
