import type { Locator } from '@playwright/test'
import { AccountPage } from './account.page'

export class AccountNotificationsPage extends AccountPage {
    async open(): Promise<void> {
        await this.page.goto('/shop/account/notifications')
    }

    orderUpdatesSwitch(): Locator {
        return this.page.getByTestId('notify-order-updates')
    }

    newsletterSwitch(): Locator {
        return this.page.getByTestId('notify-newsletter')
    }

    priceDropsSwitch(): Locator {
        return this.page.getByTestId('notify-price-drops')
    }

    textMessagesSwitch(): Locator {
        return this.page.getByTestId('notify-sms')
    }

    notificationsStatus(): Locator {
        return this.page.getByTestId('notifications-status')
    }

    notificationRows(): Locator {
        return this.page.getByTestId('notification-row')
    }

    enableBrowserNotificationsButton(): Locator {
        return this.page.getByTestId('enable-browser-notifications')
    }

    browserNotificationsStatus(): Locator {
        return this.page.getByTestId('browser-notifications-state')
    }

    sitePermissionsTable(): Locator {
        return this.page.getByTestId('site-permissions')
    }

    emailTopicCheckbox(topic: string): Locator {
        return this.page.getByTestId('notification-matrix').getByTestId(`notify-${topic}-email`)
    }
}
