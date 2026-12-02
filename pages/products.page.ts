import { Page, Locator } from "@playwright/test";
import { MainPage } from "./main.page";

export class ProductsPage extends MainPage {

    async open(): Promise<void> {
        await this.page.goto('/shop/products')
    }

    productGrid(): Locator {
        return this.page.locator('#product-grid')
    }

    productCards(): Locator {
        return this.productGrid().getByTestId('product-card')
    }

    getItem(productName: string): Locator {
        const row = this.productCards().filter({
            has: this.page.getByRole('link', { name: productName, exact: true }),
        })
        return row
    }

    sortSelect(): Locator {
        return this.page.getByLabel('Sort by', { exact: true })
    }

    async sortBy(value: string): Promise<void> {
        await this.sortSelect().selectOption({ value })
    }

    sortOption(value: string): Locator {
        return this.sortSelect().locator(`option[value="${value}"]`)
    }

    inStockSwitch(): Locator {
        return this.page.locator('#facet-in-stock-switch')
    }

    gridViewButton(): Locator {
        return this.page.locator('#view-grid')
    }

    listViewButton(): Locator {
        return this.page.locator('#view-list')
    }

    filterCategoryCheckbox(category: string): Locator {
        return this.page.getByTestId('facet-category')
            .getByRole('checkbox', { name: category, exact: true })
    }

    filterColourButton(colour: string): Locator {
        const button = this.page.getByTestId('colour-swatches')
            .getByRole('radio', { name: colour, exact: true })

        return button
    }

    filterPriceRangeOutput(): Locator {
        return this.page.locator('#price-range-output')
    }

    filterColourCheckbox(colour: string): Locator {
        const checkbox = this.page.getByTestId('facet-colour')
            .getByRole('checkbox', { name: colour, exact: true })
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

    previousPageControl(): Locator {
        return this.page.getByTestId('page-prev')
    }

    nextPageControl(): Locator {
        return this.page.getByTestId('page-next')
    }

    pageLink(pageNumber: number): Locator {
        return this.page.getByRole('link', {
            name: `Page ${pageNumber}`,
            exact: true,
        })
    }

    currentPageIndicator(): Locator {
        return this.page.locator('[data-testid="page-link"][aria-current="page"]')
    }

    filterError(): Locator {
        return this.page.getByTestId('filter-error')
    }

    maxPriceError(): Locator {
        return this.page.getByTestId('filter-max-price-error')
    }

    noResultsMessage(): Locator {
        return this.page.getByTestId('no-results')
    }

    resultsCount(): Locator {
        return this.page.getByTestId('results-count')
    }

    infiniteScrollError(): Locator {
        return this.page.getByTestId('infinite-error')
    }

    loadMoreError(): Locator {
        return this.page.getByTestId('load-error')
    }
}
