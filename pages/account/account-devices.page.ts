import type { Locator } from '@playwright/test'
import { AccountPage } from './account.page'

export class AccountDevicesPage extends AccountPage {
    async open(): Promise<void> {
        await this.page.goto('/shop/account/sessions')
    }

    thisDevice(): Locator {
        return this.page.getByTestId('this-device')
    }

    sessionRows(): Locator {
        return this.page.getByTestId('session-row')
    }

    signOutOtherDevicesButton(): Locator {
        return this.page.getByTestId('sign-out-others')
    }

    sessionsStatus(): Locator {
        return this.page.getByTestId('sessions-status')
    }

    currentSession(): Locator {
        return this.sessionRows().filter({ has: this.page.getByTestId('current-session') })
    }

    session(sessionId: string): Locator {
        return this.sessionRows().and(this.page.locator(`[data-session-id=${JSON.stringify(sessionId)}]`))
    }

    signOutDeviceButton(sessionId: string): Locator {
        return this.session(sessionId).getByTestId('revoke-session')
    }
}
