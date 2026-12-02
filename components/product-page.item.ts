import { Page, Locator } from '@playwright/test'

export class ProductPageItem {

    constructor(private readonly row: Locator) { }

    getRow(): Locator {
        return this.row
    }

    price(): Locator {
        return this.row.getByTestId('product-price')
    }
    quickAddButton(): Locator {
        return this.row.getByTestId('card-quick-add')
    }
    rating(): Locator {
        return this.row.getByTestId('product-rating')
    }

    isInStock(): Locator {
        return this.row.getByTestId('stock-badge')
    }

    compareCheckbox(): Locator {
        return this.row.getByTestId('compare-toggle')
    }

    addToCartButton(): Locator {
        return this.row.getByTestId('add-to-cart')
    }

    wishlistButton(): Locator {
        return this.row.getByTestId('wishlist-toggle')
    }
}