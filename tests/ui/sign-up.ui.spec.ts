import { validSignUpBody } from '../../factories/sign-up.factory'
import { test, expect } from '../../fixtures/ui.fixture'
import { SIGNED_UP_PATH } from '../../test-data/sign-up-rules'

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