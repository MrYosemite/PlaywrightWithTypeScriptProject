import type { Locator } from '@playwright/test'
import { AccountPage } from './account.page'

export class AccountPaymentMethodsPage extends AccountPage {
    async open(): Promise<void> {
        await this.page.goto('/shop/account/payment-methods')
    }

    savedCards(): Locator {
        return this.page.getByTestId('saved-card')
    }

    noSavedCardsMessage(): Locator {
        return this.page.getByTestId('no-saved-cards')
    }

    cardForm(): Locator {
        return this.page.getByTestId('add-card-form')
    }

    cardholderNameInput(): Locator {
        return this.cardForm().getByTestId('card-name')
    }

    cardNumberInput(): Locator {
        return this.cardForm().getByTestId('card-number')
    }

    expiryMonthInput(): Locator {
        return this.cardForm().getByTestId('card-exp-month')
    }

    expiryYearInput(): Locator {
        return this.cardForm().getByTestId('card-exp-year')
    }

    securityCodeInput(): Locator {
        return this.cardForm().getByTestId('card-cvc')
    }

    addCardError(): Locator {
        return this.cardForm().getByTestId('add-card-error')
    }

    saveCardButton(): Locator {
        return this.cardForm().getByTestId('add-card')
    }

    savedCard(cardId: string): Locator {
        return this.savedCards().and(this.page.locator(`[data-card-id=${JSON.stringify(cardId)}]`))
    }

    defaultBadge(cardId: string): Locator {
        return this.savedCard(cardId).getByTestId('saved-card-default')
    }

    makeDefaultButton(cardId: string): Locator {
        return this.savedCard(cardId).getByTestId('saved-card-make-default')
    }

    deleteCardButton(cardId: string): Locator {
        return this.savedCard(cardId).getByTestId('saved-card-delete')
    }
}
