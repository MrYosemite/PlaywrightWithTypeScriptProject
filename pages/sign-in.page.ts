import { Locator } from '@playwright/test'
import { MainPage } from './main.page'
import type { LoginBody } from '../api/auth.api'

export class SignInPage extends MainPage {

    async open(): Promise<void> {
        await this.page.goto('/shop/login')
    }

    emailInput(): Locator {
        return this.page.getByLabel('Email', { exact: true })
    }

    passwordInput(): Locator {
        return this.page.locator('#password')
    }

    passwordVisibilityToggle(): Locator {
        return this.page.locator('#toggle-password')
    }

    keepMeSignedInCheckbox(): Locator {
        return this.page.locator('#remember')
    }

    signInButton(): Locator {
        return this.page.locator('#login-button')
    }

    emailMeSignInLinkButton(): Locator {
        return this.page.locator('#email-link-signin')
    }

    signInWithPasskeyButton(): Locator {
        return this.page.locator('#signin-passkey')
    }

    continueWithNorthwindButton(): Locator {
        return this.page.getByTestId('partner-signin')
    }

    forgotPasswordLink(): Locator {
        return this.page.getByTestId('forgot-password-link')
    }

    createAccountLink(): Locator {
        return this.page.getByTestId('register-instead')
    }

    loginError(): Locator {
        return this.page.getByTestId('login-error')
    }

    emailError(): Locator {
        return this.page.getByTestId('email-error')
    }

    passwordError(): Locator {
        return this.page.getByTestId('password-error')
    }

    signInNotice(): Locator {
        return this.page.getByTestId('notice')
    }

    sessionExpiredNotice(): Locator {
        return this.page.getByTestId('session-expired-notice')
    }

    magicLinkStatus(): Locator {
        return this.page.getByTestId('magic-link-status')
    }

    passkeySignInStatus(): Locator {
        return this.page.getByTestId('passkey-signin-status')
    }

    northwindSignInError(): Locator {
        return this.page.getByTestId('partner-signin-error')
    }

    northwindPopupBlockedMessage(): Locator {
        return this.page.getByTestId('partner-popup-blocked')
    }

    async fillForm(user: LoginBody): Promise<void> {
        await this.emailInput().fill(user.email)
        await this.passwordInput().fill(user.password)
        await this.keepMeSignedInCheckbox().setChecked(Boolean(user.remember))
    }
}
