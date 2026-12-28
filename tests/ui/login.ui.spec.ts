import { validLoginBody } from '../../factories/login.factory'
import { test, expect } from '../../fixtures/ui.fixture'
import { CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS } from '../../test-data/accounts'
import { CART_PATH, DEFAULT_LOGGED_IN_PATH } from '../../test-data/login-rules'

test.describe('Login page', () => {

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

test.describe('Successful login', () => {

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
