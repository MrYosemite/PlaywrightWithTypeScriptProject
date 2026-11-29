import { Page, Locator } from "@playwright/test";

export class ProductsPage {
    private readonly page: Page

    constructor(page: Page) {
        this.page = page
    }

    async open(): Promise<void> {
        await this.page.goto('/shop/products')
    }

    getItems(): Locator {
        return this.page.locator('#product-grid')
    }

    getItem(productName: string): Locator {
        const row = this.page.getByTestId('product-card').filter({
            has: this.page.getByRole('link', { name: productName, exact: true }),
        })
        return row
    }

    sortForm(): Locator {
        return this.page.locator('#sort-form')
    }
    
    inStockSwitch(): Locator {
        return this.page.locator('#facet-id-stock-switch')
    }

    gridViewButton(): Locator {
        return this.page.locator('#view-grid')
    }

    listViewButton(): Locator {
        return this.page.locator('#view-list')
    }

    filterCategoryCheckbox(category: string): Locator {
        const checkbox = this.page.getByTestId('product-card').filter({
            has: this.page.getByRole('checkbox', { name: category, exact: true }),
        })
        return checkbox
    }

    filterColourButton(colour: string): Locator {
        const button = this.page.getByTestId('colour-swatch').filter({
            has: this.page.getByRole('radio', { name: colour, exact: true }),
        })
        return button
    }

    filterPriceRangeSlider(): Locator {
        return this.page.locator('#price-range-output')
    }

    filterColourCheckbox(colour: string): Locator {
        const checkbox = this.page.getByTestId('/facet-colour/').filter({
            has: this.page.getByRole('checkbox', { name: colour, exact: true }),
        })
        return checkbox
    }
    filterMinPriceInput(): Locator {
        return this.page.locator('#filter-min-price')
    }

    filterMaxPriceInput(): Locator {
        return this.page.locator('#filter-max-price')
    }

    filterInStockCheckBox(): Locator {
        return this.page.locator('#filter-in-stock')
    }

    filterDiscountSlider(): Locator {
        return this.page.locator('#discount-percent')
    }

    filterRating(rating: number): Locator {
        return this.page.locator(`#filter-rating-${rating}`)
    }

    applyFiltersButton(): Locator {
        return this.page.locator('#apply-filters')
    }

    clearAllFiltersButton(): Locator {
        return this.page.locator('#clear-filters')
    }
    
    previousPageButton(): Locator {
        return this.page.locator('#page-prev')
    }
    nextPageButton(): Locator {
        return this.page.locator('#page-next')
        
    }
    getPageButton(page: number): Locator {
        return this.page.getByLabel(`Page ${page}`)
    }

    itemsPerPageSelector(): Locator {
        return this.page.locator('#per-page')
    }
}