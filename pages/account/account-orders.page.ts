import { Page, Locator } from '@playwright/test'
import { AccountPage } from './account.page';

export class AccountOrdersPage extends AccountPage {

    async open(): Promise<void> {
        await this.page.goto('/shop/account/orders')
    }

    statusDropdown(): Locator {
        return this.page.locator('#status-filter')
    }

    async selectStatus(status: string): Promise<void> {
        await this.statusDropdown().selectOption({ value: status })
    }

    fromDateFilterInput(): Locator {
        return this.page.locator('#from-date')
    }

    toDateFilterInput(): Locator {
        return this.page.locator('#to-date')
    }

    orderSearchInput(): Locator {
        return this.page.locator('#order-search')
    }

    applyFiltersButton(): Locator {
        return this.page.locator('#apply-order-filters')
    }

    resetFiltersLink(): Locator {
        return this.page.locator('#reset-order-filters')
    }

    exportOdrdersToCsvButton(): Locator {
        return this.page.locator('#export-orders')
    }

    orders(): Locator {
        return this.page.getByTestId('order-row')
    }

    dateRangeError(): Locator {
        return this.page.getByTestId('to-date-error')
    }

    ordersUpdateError(): Locator {
        return this.page.getByTestId('orders-error')
    }

    retryOrderUpdatesButton(): Locator {
        return this.page.getByTestId('orders-retry')
    }

    noMatchingOrdersMessage(): Locator {
        return this.page.getByTestId('no-orders')
    }

    noOrdersYetMessage(): Locator {
        return this.page.getByTestId('orders-empty')
    }
}
