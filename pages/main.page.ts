import { Page, Locator } from '@playwright/test'

export class MainPage {

    constructor(protected readonly page: Page) {
        this.page = page
    }

    cartCount(): Locator {
        return this.page.locator('#cart-count')
    }

    shopLabButton(): Locator {
        return this.page.locator('#home-link')
    }

    searchInput(): Locator {
        return this.page.locator('#header-search-input')
    }

    searchButton(): Locator {
        return this.page.locator('#header-search-button')
    }

    signInLink(): Locator {
        return this.page.locator('#login-link')
    }

    createAccountLink(): Locator {
        return this.page.locator('#register-link')
    }

    shopCartButton(): Locator {
        return this.page.locator('#cart-link')
    }

    shopButton(): Locator {
        return this.page.locator('#mega-shop')
    }

    private shopPanel(): Locator {
        return this.page.getByTestId('mega-panel-shop')
    }

    shopPanelCategories(): Locator {
        return this.shopPanel().locator('a.mega-panel__category')
    }

    shopPanelCategory(category: string): Locator {
        return this.page.getByTestId('mega-panel-shop')
            .locator('li.mega-panel__entry')
            .filter({
                has: this.page.getByRole('link', { name: category, exact: true }),
            })
    }

    shopPanelCategoryLink(category: string): Locator {
        return this.shopPanelCategory(category).getByRole('link', { name: category, exact: true })
    }

    shopPanelCategoryNew(category: string): Locator {
        return this.shopPanelCategory(category).getByRole('link', { name: 'New in', exact: true })
    }

    shopPanelCategoryTopRated(category: string): Locator {
        return this.shopPanelCategory(category).getByRole('link', { name: 'Top rated', exact: true })
    }

    shopPanelDeals(): Locator {
        return this.shopPanel().getByRole('link', { name: 'Deals', exact: true })
    }

    shopPanelGiftCards(): Locator {
        return this.shopPanel().getByRole('link', { name: 'Gift cards', exact: true })
    }

    shopPanelStores(): Locator {
        return this.shopPanel().getByRole('link', { name: 'Stores', exact: true })
    }

    shopPanelTodaysDeals(): Locator {
        return this.shopPanel().locator('a[data-mega="promo"]')
    }

    shopPanelAllProducts(): Locator {
        return this.shopPanel().getByRole('link', { name: 'All products', exact: true })
    }

    navigationBarCategory(category: string): Locator {
        return this.page.getByRole('link', { name: category, exact: true })
            .and(this.page.getByTestId(/^nav-/))
    }

    navigationBarDeals(): Locator {
        return this.page.getByTestId('nav-deals')
    }

    navigationBarSupport(): Locator {
        return this.page.getByTestId('nav-support')
    }

    wishlist(): Locator {
        return this.page.locator('#wishlist-link')
    }

    accountMenuButton(): Locator {
        return this.page.locator('#account-menu-button')
    }

    accountMenuSelection(selection: string): Locator {
        return this.page.locator('#account-menu').getByRole('menuitem', { name: selection, exact: true })
    }

    toastMessages(): Locator {
        return this.page.getByTestId('toasts').getByTestId('toast-message')
    }

    errorToasts(): Locator {
        return this.page.getByTestId('toasts').locator('[data-testid="toast"][data-type="error"]')
    }

    searchSuggestions(): Locator {
        return this.page.getByTestId('search-suggestions')
    }
}
