import { Page, Locator } from '@playwright/test'
import { AccountPage } from './account.page'

export class AccountProfilePage extends AccountPage {

    async open(): Promise<void> {
        await this.page.goto('/shop/account')
    }

    avatar(): Locator {
        return this.page.locator('#avatar-preview')
    }

    avatarDropzone(): Locator {
        return this.page.locator('#avatar-dropzone')
    }

    firstNameInput(): Locator {
        return this.page.locator('#profile-first-name')
    }

    lastNameInput(): Locator {
        return this.page.locator('#profile-last-name')
    }

    displayNameInput(): Locator {
        return this.page.locator('#profile-display-name')
    }

    profileEmailInput(): Locator {
        return this.page.locator('#profile-email')
    }

    profilePhoneInput(): Locator {
        return this.page.locator('#profile-phone')
    }

    newsletterCheckbox(): Locator {
        return this.page.locator('#marketing-opt-in')
    }

    saveChangesButton(): Locator {
        return this.page.locator('#profile-save')
    }

    resetChangesButton(): Locator {
        return this.page.locator('#profile-reset')
    }

    newEmailInput(): Locator {
        return this.page.locator('#new-email')
    }

    currentPasswordInput(): Locator {
        return this.page.locator('#email-change-password')
    }

    sendConfirmationLinkButton(): Locator {
        return this.page.locator('#email-change-submit')
    }

    preferencesLink(): Locator {
        return this.page.getByTestId('preferences-link')
    }

    privacyCentreLink(): Locator {
        return this.page.getByTestId('privacy-centre-link')
    }

    avatarFileInput(): Locator {
        return this.page.getByTestId('avatar-file')
    }

    avatarError(): Locator {
        return this.page.getByTestId('avatar-error')
    }

    profileFormError(): Locator {
        return this.page.getByTestId('profile-form-error')
    }

    firstNameError(): Locator {
        return this.page.getByTestId('profile-first-name-error')
    }

    lastNameError(): Locator {
        return this.page.getByTestId('profile-last-name-error')
    }

    displayNameError(): Locator {
        return this.page.getByTestId('profile-display-name-error')
    }

    phoneError(): Locator {
        return this.page.getByTestId('profile-phone-error')
    }

    newEmailError(): Locator {
        return this.page.getByTestId('new-email-error')
    }

    currentPasswordError(): Locator {
        return this.page.getByTestId('email-change-password-error')
    }

    emailChangeStatus(): Locator {
        return this.page.getByTestId('email-change-status')
    }

    unsavedChangesDialog(): Locator {
        return this.page.getByTestId('unsaved-dialog')
    }

    stayAndSaveButton(): Locator {
        return this.page.getByTestId('unsaved-stay')
    }

    leaveWithoutSavingButton(): Locator {
        return this.page.getByTestId('unsaved-leave')
    }
}
