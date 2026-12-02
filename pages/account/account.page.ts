import { Locator } from "@playwright/test"
import { MainPage } from "../main.page"

export abstract class AccountPage extends MainPage {
    
    accountNavigation(): Locator {
        return this.page.getByRole('navigation', { name: 'Account', exact: true })
    }

    accountNavigationLink(label: string): Locator {
        return this.accountNavigation().getByRole('link', { name: label, exact: true })
    }

    currentAccountNavigationLink(): Locator {
        return this.accountNavigation().locator('a[aria-current="page"]')
    }
}
