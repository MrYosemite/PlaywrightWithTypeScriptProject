import type { ContinueWithNorthWindResponses, SignUpResponses } from '../../api/auth.api'
import { northWindAuthorizeParams, validSignUpBody } from '../../factories/sign-up.factory'
import { expect, test } from '../../fixtures/api.fixture'
import { NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT } from '../../test-data/accounts'


test.describe('Successful sign up', { tag: '@smoke' }, () => {

    test('new shopper can sign up with valid details', async ({ authApi, createdUserIds }) => {

        const requestBody = validSignUpBody()
        const response = await authApi.signUp(requestBody)
        expect(response.status(), await response.text()).toBe(201)
        const signUpResponseBody: SignUpResponses[201] = await response.json()

        const user = signUpResponseBody.user
        createdUserIds.push(user.id)

        expect(user.email).toBe(requestBody.email)
        expect(user.firstName).toBe(requestBody.firstName)
        expect(user.lastName).toBe(requestBody.lastName)
        expect(user.role).toBe('customer')
        expect(typeof user.id).toBe('number')
    })

    test('new shopper can sign up with a NorthWind account', async ({ authApi, northWindIdApi, createdUserIds }) => {

        const params = northWindAuthorizeParams()
        const signInResponse = await northWindIdApi.signIn({
            ...params,
            email: NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT.email,
            password: NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT.password
        })
        expect(signInResponse.status(), await signInResponse.text()).toBe(303)

        const consentResponse = await northWindIdApi.answerConsent({ ...params, decision: 'allow' })
        expect(consentResponse.status(), await consentResponse.text()).toBe(303)
        const location = consentResponse.headers()['location']
        const code = new URL(location).searchParams.get('code')
        if (!code) {
            throw new Error(`NorthWind returned no code: ${location}`)
        }

        const continueWithNorthWindIdResponse = await authApi.continueWithNorthWindId({ code, state: params.state })
        expect(continueWithNorthWindIdResponse.status(), await continueWithNorthWindIdResponse.text()).toBe(200)

        const continueWithNorthWindResponseBody: ContinueWithNorthWindResponses[200] = await continueWithNorthWindIdResponse.json()
        createdUserIds.push(continueWithNorthWindResponseBody.user.id)
        expect(typeof continueWithNorthWindResponseBody.user.id).toBe('number')
        expect(continueWithNorthWindResponseBody.user.name).toBe(NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT.firstName)
        expect(continueWithNorthWindResponseBody.user.email).toBe(NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT.email)
        expect(continueWithNorthWindResponseBody.created).toBe(true)
        expect(continueWithNorthWindResponseBody.provider).toBe('northwind')
    })
})

test.describe('Unsuccessful sign up', () => {
    test('shopper cannot sign up with an email that is already registered', async ({ authApi, createdUserIds }) => {

        const requestBody = validSignUpBody()
        const firstSignUpResponse = await authApi.signUp(requestBody)
        expect(firstSignUpResponse.status(), await firstSignUpResponse.text()).toBe(201)
        const firstSignUpResponseBody: SignUpResponses[201] = await firstSignUpResponse.json()

        const user = firstSignUpResponseBody.user
        createdUserIds.push(user.id)

        const secondSignUpResponse = await authApi.signUp(requestBody)
        expect(secondSignUpResponse.status(), await secondSignUpResponse.text()).toBe(409)
        const secondSignUpResponseBody: SignUpResponses[409] = await secondSignUpResponse.json()
        expect(secondSignUpResponseBody.error).toBe('An account with this email already exists.')
        expect(secondSignUpResponseBody.code).toBe('email_taken')
        expect(secondSignUpResponseBody.fields?.email).toBe('An account with this email already exists.')
    })

    test('shopper cannot sign up with an email that is already registered in different letter case', async ({ authApi, createdUserIds }) => {

        const requestBody = validSignUpBody()
        const firstSignUpResponse = await authApi.signUp(requestBody)
        expect(firstSignUpResponse.status(), await firstSignUpResponse.text()).toBe(201)
        const firstSignUpResponseBody: SignUpResponses[201] = await firstSignUpResponse.json()

        const user = firstSignUpResponseBody.user
        createdUserIds.push(user.id)

        const secondSignUpResponse = await authApi.signUp({ ...requestBody, email: requestBody.email.toUpperCase() })
        expect(secondSignUpResponse.status(), await secondSignUpResponse.text()).toBe(409)
        const secondSignUpResponseBody: SignUpResponses[409] = await secondSignUpResponse.json()
        expect(secondSignUpResponseBody.error).toBe('An account with this email already exists.')
        expect(secondSignUpResponseBody.code).toBe('email_taken')
        expect(secondSignUpResponseBody.fields?.email).toBe('An account with this email already exists.')
    })

    test('shopper cannot sign up with a password that does not contain a symbol', async ({ authApi }) => {

        const invalidPassword = 'Passw0rd'
        const requestBody = validSignUpBody({ password: invalidPassword, confirmPassword: invalidPassword })
        const signUpResponse = await authApi.signUp(requestBody)

        expect(signUpResponse.status(), await signUpResponse.text()).toBe(422)
        const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
        expect(signUpResponseBody.error).toBe('Password must contain a symbol.')
        expect(signUpResponseBody.code).toBe('validation_failed')
        expect(signUpResponseBody.fields?.password).toBe('Password must contain a symbol.')
        expect(signUpResponseBody.rules).toContain('symbol')
    })

    test('shopper cannot sign up with a password that does not contain a digit', async ({ authApi }) => {

        const invalidPassword = 'Passw!rd'
        const requestBody = validSignUpBody({ password: invalidPassword, confirmPassword: invalidPassword })
        const signUpResponse = await authApi.signUp(requestBody)

        expect(signUpResponse.status(), await signUpResponse.text()).toBe(422)
        const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
        expect(signUpResponseBody.error).toBe('Password must contain a digit.')
        expect(signUpResponseBody.code).toBe('validation_failed')
        expect(signUpResponseBody.fields?.password).toBe('Password must contain a digit.')
        expect(signUpResponseBody.rules).toContain('digit')
    })

    test('shopper cannot sign up with a password that does not contain an uppercase letter', async ({ authApi }) => {

        const invalidPassword = 'passw!rd3'
        const requestBody = validSignUpBody({ password: invalidPassword, confirmPassword: invalidPassword })
        const signUpResponse = await authApi.signUp(requestBody)

        expect(signUpResponse.status(), await signUpResponse.text()).toBe(422)
        const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
        expect(signUpResponseBody.error).toBe('Password must contain an uppercase letter.')
        expect(signUpResponseBody.code).toBe('validation_failed')
        expect(signUpResponseBody.fields?.password).toBe('Password must contain an uppercase letter.')
        expect(signUpResponseBody.rules).toContain('upper')
    })

    test('shopper cannot sign up with a common password', async ({ authApi }) => {

        const commonPassword = 'Password123!'
        const requestBody = validSignUpBody({ password: commonPassword, confirmPassword: commonPassword })
        const signUpResponse = await authApi.signUp(requestBody)

        expect(signUpResponse.status(), await signUpResponse.text()).toBe(422)
        const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
        expect(signUpResponseBody.error).toBe('This password is too common. Choose one that is harder to guess.')
        expect(signUpResponseBody.code).toBe('password_too_common')
        expect(signUpResponseBody.fields?.password).toBe('This password is too common. Choose one that is harder to guess.')
        expect(signUpResponseBody.rules).toContain('common')
    })

    test('shopper cannot sign up with a different confirmation password', async ({ authApi }) => {

        const mismatchedPassword = 'Password1!23!'
        const requestBody = validSignUpBody({ confirmPassword: mismatchedPassword })
        const signUpResponse = await authApi.signUp(requestBody)

        expect(signUpResponse.status(), await signUpResponse.text()).toBe(422)
        const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
        expect(signUpResponseBody.error).toBe('Passwords do not match.')
        expect(signUpResponseBody.code).toBe('validation_failed')
        expect(signUpResponseBody.fields?.confirmPassword).toBe('Passwords do not match.')
        expect(signUpResponseBody.rules).toHaveLength(0)
    })
})