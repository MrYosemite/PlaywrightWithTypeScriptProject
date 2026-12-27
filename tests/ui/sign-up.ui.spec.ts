import { validSignUpBody } from '../../factories/sign-up.factory'
import { test, expect } from '../../fixtures/ui.fixture'
import { SIGNED_UP_PATH } from '../../test-data/sign-up-rules'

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

        const { firstName, lastName, email, password, confirmPassword } = validSignUpBody()

        await createAccountPage.open()
        await createAccountPage.firstNameInput().fill(firstName)
        await createAccountPage.lastNameInput().fill(lastName)
        await createAccountPage.emailInput().fill(email)
        await createAccountPage.passwordInput().fill(password)
        await createAccountPage.confirmPasswordInput().fill(confirmPassword)
        await createAccountPage.acceptTermsCheckbox().check()
        await createAccountPage.sendOccasionalOffersCheckbox().check()
        createdUserEmails.push(email)
        await createAccountPage.createAccountButton().click()

        await expect(page).toHaveURL(SIGNED_UP_PATH)
        await expect(mainPage.accountMenuButton()).toHaveText(firstName)
    })
})

test.describe('Unsuccessful sign up', () => {

})