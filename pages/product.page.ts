import type { Locator } from '@playwright/test'
import { MainPage } from './main.page'

export class ProductPage extends MainPage {

    async open(slug: string): Promise<void> {
        await this.page.goto(`/shop/products/${slug}`)
    }

    async addToCart(): Promise<void> {
        const addToCartButton = this.page.locator('#add-to-cart')
        await addToCartButton.click()
    }

    quantityInput(): Locator {
        return this.page.getByTestId('quantity')
    }

    quantityError(): Locator {
        return this.page.getByTestId('quantity-error')
    }

    optionsError(): Locator {
        return this.page.getByTestId('options-error')
    }

    addToCartError(): Locator {
        return this.page.getByTestId('add-error')
    }

    stockStatus(): Locator {
        return this.page.getByTestId('stock-status')
    }

    restockNotificationStatus(): Locator {
        return this.page.getByTestId('notify-status')
    }

    recommendationsEmptyMessage(): Locator {
        return this.page.getByTestId('recommendations-empty')
    }

    recommendationsError(): Locator {
        return this.page.getByTestId('recommendations-error')
    }

    noReviewsMessage(): Locator {
        return this.page.getByTestId('no-reviews')
    }

    reviewRatingError(): Locator {
        return this.page.getByTestId('review-rating-error')
    }

    reviewTitleError(): Locator {
        return this.page.getByTestId('review-title-error')
    }

    reviewBodyError(): Locator {
        return this.page.getByTestId('review-body-error')
    }

    reviewPhotosError(): Locator {
        return this.page.getByTestId('review-photos-error')
    }

    reviewStatus(): Locator {
        return this.page.getByTestId('review-status')
    }
}
