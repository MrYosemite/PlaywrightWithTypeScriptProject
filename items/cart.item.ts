import { Locator } from '@playwright/test'

export class CartItem{

    constructor(private readonly row: Locator) {}
    
    getRow(): Locator {
        return this.row
    }
    
    getQuantityInput():Locator {
        return this.row.getByTestId('line-qty')
    }

    async increaseAmount() {
        const increaseButton = this.getIncreaseButton()
        await increaseButton.click()
    }

    async decreaseAmount() {
        const decreaseButton = this.getDecreaseButton()
        await decreaseButton.click()
    }

    private getIncreaseButton():Locator {
        return this.row.getByTestId('line-qty-increase')
    }

    getDecreaseButton():Locator {
        return this.row.getByTestId('line-qty-decrease')
    }

    getQuantityError(): Locator {
        return this.row.getByTestId('line-error')
    }

}