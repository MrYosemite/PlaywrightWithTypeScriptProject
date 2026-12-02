import type { Locator } from '@playwright/test'
import { AccountPage } from './account.page'

export class AccountSecurityPage extends AccountPage {
    async open(): Promise<void> {
        await this.page.goto('/shop/account/security')
    }

    currentPasswordInput(): Locator {
        return this.page.getByTestId('current-password')
    }

    newPasswordInput(): Locator {
        return this.page.getByTestId('new-password')
    }

    confirmNewPasswordInput(): Locator {
        return this.page.getByTestId('confirm-new-password')
    }

    changePasswordButton(): Locator {
        return this.page.getByTestId('change-password')
    }

    twoStepStatus(): Locator {
        return this.page.getByTestId('mfa-status')
    }

    useAuthenticatorAppButton(): Locator {
        return this.page.getByTestId('mfa-enrol-totp')
    }

    authenticatorQrCode(): Locator {
        return this.page.getByTestId('mfa-qr')
    }

    verifyAuthenticatorButton(): Locator {
        return this.page.getByTestId('mfa-verify')
    }

    useTextMessagesButton(): Locator {
        return this.page.getByTestId('mfa-enrol-sms-start')
    }

    mobileNumberInput(): Locator {
        return this.page.getByTestId('mfa-phone')
    }

    sendSmsCodeButton(): Locator {
        return this.page.getByTestId('mfa-enrol-sms')
    }

    smsCodeInput(): Locator {
        return this.page.getByTestId('mfa-sms-code')
    }

    confirmSmsSetupButton(): Locator {
        return this.page.getByTestId('mfa-sms-confirm')
    }

    twoStepSetupError(): Locator {
        return this.page.getByTestId('mfa-error')
    }

    disableTwoStepPasswordInput(): Locator {
        return this.page.getByTestId('mfa-disable-password')
    }

    disableTwoStepCodeInput(): Locator {
        return this.page.getByTestId('mfa-disable-code')
    }

    disableTwoStepButton(): Locator {
        return this.page.getByTestId('mfa-disable')
    }

    disableTwoStepError(): Locator {
        return this.page.getByTestId('mfa-disable-error')
    }

    regenerateRecoveryCodesButton(): Locator {
        return this.page.getByTestId('recovery-regenerate')
    }

    recoveryCodes(): Locator {
        return this.page.getByTestId('recovery-codes')
    }

    downloadRecoveryCodesButton(): Locator {
        return this.page.getByTestId('download-recovery-codes')
    }

    copyRecoveryCodesButton(): Locator {
        return this.page.getByTestId('copy-recovery-codes')
    }

    passkeys(): Locator {
        return this.page.getByTestId('passkey')
    }

    noPasskeysMessage(): Locator {
        return this.page.getByTestId('no-passkeys')
    }

    passkeyNameInput(): Locator {
        return this.page.getByTestId('passkey-name')
    }

    addPasskeyButton(): Locator {
        return this.page.getByTestId('add-passkey')
    }

    testPasskeySignInButton(): Locator {
        return this.page.getByTestId('signin-passkey')
    }

    passkeyStatus(): Locator {
        return this.page.getByTestId('passkey-status')
    }

    securityTab(label: string): Locator {
        return this.page.getByTestId('security-tabs').getByRole('tab', { name: label, exact: true })
    }

    authenticatorCodeDigit(position: number): Locator {
        return this.page.getByTestId('mfa-totp-form').getByTestId(`otp-${position}`)
    }

    currentPasswordError(): Locator {
        return this.page.getByTestId('current-password-error')
    }

    newPasswordError(): Locator {
        return this.page.getByTestId('new-password-error')
    }

    confirmNewPasswordError(): Locator {
        return this.page.getByTestId('confirm-new-password-error')
    }

    recoveryCopyStatus(): Locator {
        return this.page.getByTestId('recovery-copy-status')
    }
}
