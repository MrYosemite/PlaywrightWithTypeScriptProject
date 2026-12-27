import { validSignUpBody } from '../../factories/sign-up.factory'
import { test, expect } from '../../fixtures/ui.fixture'
import { CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS } from '../../test-data/accounts'
import { DUPLICATE_EMAIL, MISMATCHED_CONFIRM_PASSWORD, SIGN_UP_PAGE_PATH, SIGNED_UP_PATH, TERMS_NOT_ACCEPTED } from '../../test-data/sign-up-rules'

test.describe('Sign up page', () => {

    test.beforeEach(async ({ createAccountPage }) => {
        await createAccountPage.open()
    })

    test('shows all sign up fields and buttons', async ({ createAccountPage }) => {

        await expect(createAccountPage.firstNameInput()).toBeVisible()
        await expect(createAccountPage.lastNameInput()).toBeVisible()
        await expect(createAccountPage.emailInput()).toBeVisible()
        await expect(createAccountPage.passwordInput()).toBeVisible()
        await expect(createAccountPage.confirmPasswordInput()).toBeVisible()
        await expect(createAccountPage.birthYearInput()).toBeVisible()
        await expect(createAccountPage.acceptTermsCheckbox()).toBeVisible()
        await expect(createAccountPage.sendOccasionalOffersCheckbox()).toBeVisible()
        await expect(createAccountPage.createAccountButton()).toBeVisible()
        await expect(createAccountPage.continueWithNorthwindButton()).toBeVisible()
        await expect(createAccountPage.signInLink()).toBeVisible()
    })

    test('terms and offers are not ticked by default', async ({ createAccountPage }) => {
        
        await expect(createAccountPage.acceptTermsCheckbox()).not.toBeChecked()
        await expect(createAccountPage.sendOccasionalOffersCheckbox()).not.toBeChecked()
    })
})

test.describe('Successful sign up', () => {

    test('new shopper can sign up with valid details', { tag: '@smoke' }, async ({ page, createAccountPage, mainPage, createdUserEmails }) => {

        const user = validSignUpBody()
        
        await createAccountPage.open()
        await createAccountPage.fillForm(user)
        createdUserEmails.push(user.email)
        
        await createAccountPage.createAccountButton().click()
        await expect(page).toHaveURL(SIGNED_UP_PATH)
        await expect(mainPage.accountMenuButton()).toHaveText(user.firstName)
    })
})

test.describe('Unsuccessful sign up', () => {

    test('new shopper cannot sign up with different confirmation password', async ({ page, createAccountPage, createdUserEmails }) => {

        const user = validSignUpBody({ confirmPassword: MISMATCHED_CONFIRM_PASSWORD.confirmPassword })
        
        await createAccountPage.open()
        await createAccountPage.fillForm(user)
        createdUserEmails.push(user.email)
        
        await createAccountPage.createAccountButton().click()
        await expect(createAccountPage.confirmPasswordError()).toBeVisible()
        await expect(createAccountPage.confirmPasswordError()).toHaveText(MISMATCHED_CONFIRM_PASSWORD.error)
        await expect(page).toHaveURL(SIGN_UP_PAGE_PATH)
    })

    test('new shopper cannot sign up without accepting terms', async ({ page, createAccountPage, createdUserEmails }) => {

        const user = validSignUpBody({ acceptTerms: TERMS_NOT_ACCEPTED[0].acceptTerms })
        
        await createAccountPage.open()
        await createAccountPage.fillForm(user)
        createdUserEmails.push(user.email)
        
        await createAccountPage.createAccountButton().click()
        await expect(createAccountPage.termsError()).toBeVisible()
        await expect(createAccountPage.termsError()).toHaveText(TERMS_NOT_ACCEPTED[0].error)
        await expect(page).toHaveURL(SIGN_UP_PAGE_PATH)
    })

    test('new shopper cannot sign up with an email that is already used by another account', async ({ page, createAccountPage }) => {

        const user = validSignUpBody({ email: CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS.email })
        
        await createAccountPage.open()
        await createAccountPage.fillForm(user)
        
        await createAccountPage.createAccountButton().click()
        await expect(createAccountPage.registrationError()).toBeVisible()
        await expect(createAccountPage.registrationError()).toContainText(DUPLICATE_EMAIL.error)
        await expect(createAccountPage.signInInsteadLink()).toBeVisible()
        await expect(page).toHaveURL(SIGN_UP_PAGE_PATH)
    })
})