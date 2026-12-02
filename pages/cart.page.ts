import { Page, Locator } from '@playwright/test'
import { CartItem } from '../components/cart.item'
import { MainPage } from './main.page'

export class CartPage extends MainPage {

    async open(): Promise<void> {
        await this.page.goto('/shop/cart')
    }

    getItem(productName: string): CartItem {
        const row = this.getAllItems().filter({
            has: this.page.getByRole('link', { name: productName, exact: true }),
        })
        return new CartItem(row)
    }

    getAllItems(): Locator {
        return this.page.getByTestId('cart-line')
    }

    promoCodeInput(): Locator {
        return this.page.locator('#promo-code')
    }

    applyPromoCodeButton(): Locator {
        return this.page.locator('#apply-promo')
    }

    wrapMyOrderAsAGiftCheckbox(): Locator {
        return this.page.locator('#gift-wrap')
    }

    giftMessageInput(): Locator {
        return this.page.locator('#gift-message')
    }

    summarySubtotal(): Locator {
        return this.page.locator('#summary-subtotal')
    }

    summaryDiscount(): Locator {
        return this.page.locator('#summary-discount')
    }

    summaryShipping(): Locator {
        return this.page.locator('#summary-shipping')
    }

    summaryTotal(): Locator {
        return this.page.locator('#summary-total')
    }

    checkoutLink(): Locator {
        return this.page.locator('#checkout-button')
    }

    continueShoppingLink(): Locator {
        return this.page.locator('#cart-continue-shopping')
    }

    recommendations(): Locator {
        return this.page.locator('#cart-recommendations-list').getByTestId('product-card')
    }

    continueShoppingButton(): Locator {
        return this.page.locator('#continue-shopping')
    }

    emptyCartState(): Locator {
        return this.page.getByTestId('cart-empty')
    }

    cartStatus(): Locator {
        return this.page.getByTestId('cart-status')
    }

    promoMessage(): Locator {
        return this.page.getByTestId('promo-message')
    }

    giftOptionsStatus(): Locator {
        return this.page.getByTestId('gift-options-status')
    }

    checkoutBlockedMessage(): Locator {
        return this.page.getByTestId('checkout-blocked')
    }
}
