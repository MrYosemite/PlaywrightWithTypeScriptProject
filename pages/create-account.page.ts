import { Page, Locator } from '@playwright/test'
import { MainPage } from './main.page'
import { SignUpBody } from '../api/auth.api'

export class CreateAccountPage extends MainPage {

    async open(): Promise<void> {
        await this.page.goto('/shop/register')
    }

    firstNameInput(): Locator {
        return this.page.locator('#first-name')
    }

    lastNameInput(): Locator {
        return this.page.locator('#last-name')
    }

    emailInput(): Locator {
        return this.page.locator('#reg-email')
    }

    passwordInput(): Locator {
        return this.page.locator('#password')
    }

    passwordVisibilityToggle(): Locator {
        return this.page.locator('#toggle-password')
    }

    confirmPasswordInput(): Locator {
        return this.page.locator('#confirm-password')
    }

    birthYearInput(): Locator {
        return this.page.locator('#reg-birth-year')
    }

    acceptTermsCheckbox(): Locator {
        return this.page.locator('#terms')
    }

    sendOccasionalOffersCheckbox(): Locator {
        return this.page.locator('#newsletter')
    }

    createAccountButton(): Locator {
        return this.page.locator('#register-button')
    }

    continueWithNorthwindButton(): Locator {
        return this.page.locator('#partner-signin')
    }

    signInLink(): Locator {
        return this.page.getByTestId('login-instead')
    }

    registrationError(): Locator {
        return this.page.getByTestId('register-error')
    }

    registrationFieldErrors(): Locator {
        return this.page.getByTestId('server-field-error')
    }

    firstNameError(): Locator {
        return this.page.getByTestId('first-name-error')
    }

    lastNameError(): Locator {
        return this.page.getByTestId('last-name-error')
    }

    registrationEmailError(): Locator {
        return this.page.getByTestId('reg-email-error')
    }

    emailAvailabilityStatus(): Locator {
        return this.page.getByTestId('reg-email-status')
    }

    passwordError(): Locator {
        return this.page.getByTestId('password-error')
    }

    confirmPasswordError(): Locator {
        return this.page.getByTestId('confirm-password-error')
    }

    termsError(): Locator {
        return this.page.getByTestId('terms-error')
    }

    signInInsteadLink(): Locator {
        return this.page.getByTestId('sign-in-instead')
    }

    northwindSignInError(): Locator {
        return this.page.getByTestId('partner-signin-error')
    }

    northwindPopupBlockedMessage(): Locator {
        return this.page.getByTestId('partner-popup-blocked')
    }

    async fillForm(user: SignUpBody): Promise<void> {
        await this.firstNameInput().fill(user.firstName)
        await this.lastNameInput().fill(user.lastName)
        await this.emailInput().fill(user.email)
        await this.passwordInput().fill(user.password)
        await this.confirmPasswordInput().fill(user.confirmPassword)
        await this.acceptTermsCheckbox().setChecked(Boolean(user.acceptTerms))
        await this.sendOccasionalOffersCheckbox().check()
    }
}
