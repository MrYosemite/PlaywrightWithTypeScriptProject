import { validLoginBody } from '../../factories/login.factory'
import { test, expect } from '../../fixtures/ui.fixture'
import { CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS } from '../../test-data/accounts'
import { ACCOUNT_LOCKOUT, BLOCKED_ACCOUNTS, CART_PATH, DEFAULT_LOGGED_IN_PATH, EMPTY_EMAIL_ERROR, EMPTY_PASSWORD_ERROR, INVALID_CREDENTIALS_ERROR, LOGIN_PAGE_PATH, WRONG_PASSWORD } from '../../test-data/login-rules'

test.describe('Login page', { tag: '@login' }, () => {

    test.beforeEach(async ({ signInPage }) => {
        await signInPage.open()
    })

    test('shows all login fields and buttons', async ({ signInPage }) => {

        await expect(signInPage.emailInput()).toBeVisible()
        await expect(signInPage.passwordInput()).toBeVisible()
        await expect(signInPage.passwordVisibilityToggle()).toBeVisible()
        await expect(signInPage.keepMeSignedInCheckBox()).toBeVisible()
        await expect(signInPage.signInButton()).toBeVisible()
        await expect(signInPage.continueWithNorthwindButton()).toBeVisible()
        await expect(signInPage.emailMeSignInLinkButton()).toBeVisible()
        await expect(signInPage.signInWithPasskeyButton()).toBeVisible()
        await expect(signInPage.forgotPasswordLink()).toBeVisible()
        await expect(signInPage.createAccountLink()).toBeVisible()
    })

    test('keep me signed in is not ticked by default', async ({ signInPage }) => {

        await expect(signInPage.keepMeSignedInCheckBox()).not.toBeChecked()
    })
})

test.describe('Successful login', { tag: '@login' }, () => {

    test('shopper can sign in with a valid email and password', { tag: '@smoke' }, async ({ page, signInPage }) => {

        const user = validLoginBody()
        const name = CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS.firstName

        await signInPage.open()
        await signInPage.fillForm(user)
        await signInPage.signInButton().click()
        await expect(page).toHaveURL(DEFAULT_LOGGED_IN_PATH)
        await expect(signInPage.accountMenuButton()).toHaveText(name)
    })

    test('shopper returns to the cart after signing in from it', async ({ page, cartPage, signInPage }) => {

        const user = validLoginBody()
        const name = CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS.firstName

        await cartPage.open()
        await cartPage.signInLink().click()
        await signInPage.fillForm(user)
        await signInPage.signInButton().click()
        await expect(page).toHaveURL(CART_PATH)
        await expect(signInPage.accountMenuButton()).toHaveText(name)
    })
})

test.describe('Unsuccessful login', { tag: '@login' }, () => {

    test('shopper cannot sign in with a valid email and invalid password', async ({ page, signInPage, createUser }) => {

        const { email } = await createUser()
        await signInPage.open()
        await signInPage.fillForm({ email, password: WRONG_PASSWORD })
        await signInPage.signInButton().click()
        await expect(signInPage.loginError()).toBeVisible()
        await expect(signInPage.loginError()).toHaveText(INVALID_CREDENTIALS_ERROR.error)
        await expect(page).toHaveURL(LOGIN_PAGE_PATH)
    })

    test('shopper cannot sign in when the email and the password are missing', async ({ page, signInPage }) => {

        await signInPage.open()
        await signInPage.signInButton().click()
        await expect(signInPage.emailError()).toBeVisible()
        await expect(signInPage.emailError()).toHaveText(EMPTY_EMAIL_ERROR)
        await expect(signInPage.passwordError()).toBeVisible()
        await expect(signInPage.passwordError()).toHaveText(EMPTY_PASSWORD_ERROR)
        await expect(page).toHaveURL(LOGIN_PAGE_PATH)
    })

    test('user account is locked after too many failed logins', async ({ page, signInPage, createUser }) => {

        const { email, password } = await createUser()
        await signInPage.open()

        for (let attempt = 1; attempt < ACCOUNT_LOCKOUT.maxFailedLogins; attempt++) {
            await signInPage.fillForm({ email, password: WRONG_PASSWORD })
            await signInPage.signInButton().click()
            await expect(signInPage.loginError()).toBeVisible()
            await expect(signInPage.loginError()).toHaveText(INVALID_CREDENTIALS_ERROR.error)
        }

        await signInPage.fillForm({ email, password: WRONG_PASSWORD })
        await signInPage.signInButton().click()
        await expect(signInPage.loginError()).toBeVisible()
        await expect(signInPage.loginError()).toHaveText(ACCOUNT_LOCKOUT.error)

        await signInPage.fillForm({ email, password })
        await signInPage.signInButton().click()
        await expect(signInPage.loginError()).toBeVisible()
        await expect(signInPage.loginError()).toHaveText(ACCOUNT_LOCKOUT.error)
        await expect(page).toHaveURL(LOGIN_PAGE_PATH)
    })

    for (const { accountStatus, error } of BLOCKED_ACCOUNTS) {
        test(`shopper cannot sign in when the account is ${accountStatus}`, async ({ page, signInPage, createUser }) => {

            const { email, password } = await createUser({ status: accountStatus })
            await signInPage.open()
            await signInPage.fillForm({ email, password })
            await signInPage.signInButton().click()
            await expect(signInPage.loginError()).toBeVisible()
            await expect(signInPage.loginError()).toContainText(error)
            await expect(page).toHaveURL(LOGIN_PAGE_PATH)
        })
    }
})
