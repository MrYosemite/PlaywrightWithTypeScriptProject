import type { Locator } from '@playwright/test'
import { AccountPage } from './account.page'

export class AccountPrivacyPage extends AccountPage {
    async open(): Promise<void> {
        await this.page.goto('/shop/account/privacy')
    }

    prepareDataExportButton(): Locator {
        return this.page.getByTestId('export-my-data')
    }

    exportProgress(): Locator {
        return this.page.getByTestId('export-progress')
    }

    exportStatus(): Locator {
        return this.page.getByTestId('export-status')
    }

    downloadExportLink(): Locator {
        return this.page.getByTestId('export-download')
    }

    cookieRows(): Locator {
        return this.page.getByTestId('cookie-row')
    }

    clearSiteDataButton(): Locator {
        return this.page.getByTestId('clear-site-data')
    }

    clearSiteDataStatus(): Locator {
        return this.page.getByTestId('clear-site-data-result')
    }

    deletionBanner(): Locator {
        return this.page.getByTestId('deletion-banner')
    }

    keepAccountButton(): Locator {
        return this.page.getByTestId('cancel-deletion')
    }

    deleteAccountButton(): Locator {
        return this.page.getByTestId('delete-account')
    }

    deletionDialog(): Locator {
        return this.page.getByTestId('deletion-dialog')
    }

    deletionDate(): Locator {
        return this.deletionDialog().getByTestId('deletion-date')
    }

    deletionPasswordInput(): Locator {
        return this.deletionDialog().getByTestId('deletion-password')
    }

    deletionError(): Locator {
        return this.deletionDialog().getByTestId('deletion-error')
    }

    cancelDeletionDialogButton(): Locator {
        return this.deletionDialog().getByTestId('deletion-cancel')
    }

    confirmDeletionButton(): Locator {
        return this.deletionDialog().getByTestId('deletion-confirm')
    }
}
