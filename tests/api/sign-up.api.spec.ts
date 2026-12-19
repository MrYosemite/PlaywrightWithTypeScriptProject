import type { ContinueWithNorthWindResponses, GetMyProfileResponses, SignUpResponses } from '../../api/auth.api'
import { northWindAuthorizeParams, validSignUpBody } from '../../factories/sign-up.factory'
import { expect, test } from '../../fixtures/api.fixture'
import { NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT } from '../../test-data/accounts'
import { INVALID_NAMES, INVALID_PASSWORDS, NAME_FIELDS, VALID_EMAILS, INVALID_EMAILS, VALID_NAMES, VALID_PASSWORDS, TERMS_NOT_ACCEPTED, MISSING_FIELDS } from '../../test-data/sign-up-rules'


test.describe('Successful sign up', () => {

    test('new shopper can sign up with valid details', { tag: '@smoke' }, async ({ authApi, createdUserIds }) => {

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

    test('new shopper is signed in after signing up', { tag: '@smoke' }, async ({ authApi, createdUserIds }) => {

        const signUpResponse = await authApi.signUp(validSignUpBody())
        expect(signUpResponse.status(), await signUpResponse.text()).toBe(201)
        const signUpResponseBody: SignUpResponses[201] = await signUpResponse.json()
        const user = signUpResponseBody.user
        createdUserIds.push(user.id)

        const signedInUserResponse = await authApi.getSignedInUser()
        expect(signedInUserResponse.status(), await signedInUserResponse.text()).toBe(200)
        const signedInUserResponseBody: GetMyProfileResponses[200] = await signedInUserResponse.json()
        expect(signedInUserResponseBody.user.id).toBe(user.id)
    })

    test('new shopper can sign up with a NorthWind account', { tag: '@smoke' }, async ({ authApi, northWindIdApi, createdUserIds }) => {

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

    for (const passwordCase of VALID_PASSWORDS) {
        test(`new shopper can sign up with a password that ${passwordCase.reason}`, async ({ authApi, createdUserIds }) => {

            const requestBody = validSignUpBody({ password: passwordCase.password, confirmPassword: passwordCase.password })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(201)
            const signUpResponseBody: SignUpResponses[201] = await signUpResponse.json()
            const user = signUpResponseBody.user
            createdUserIds.push(user.id)
        })
    }

    for (const { field, label } of NAME_FIELDS) {
        for (const fieldCase of VALID_NAMES) {
            test(`new shopper can sign up with a ${label} that ${fieldCase.reason}`, async ({ authApi, createdUserIds }) => {
                const requestBody = validSignUpBody({ [field]: fieldCase.name })
                const signUpResponse = await authApi.signUp(requestBody)

                expect(signUpResponse.status(), await signUpResponse.text()).toBe(201)
                const signUpResponseBody: SignUpResponses[201] = await signUpResponse.json()
                const user = signUpResponseBody.user
                createdUserIds.push(user.id)
                expect(user[field]).toBe(fieldCase.name.trim())
            })
        }
    }

    for (const emailCase of VALID_EMAILS) {
        test(`new shopper can sign up with an email that ${emailCase.reason}`, async ({ authApi, createdUserIds }) => {
            const email = emailCase.email()
            const requestBody = validSignUpBody({ email })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(201)
            const signUpResponseBody: SignUpResponses[201] = await signUpResponse.json()
            const user = signUpResponseBody.user
            createdUserIds.push(user.id)
            expect(user.email).toBe(email.toLowerCase())
        })
    }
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

    for (const passwordCase of INVALID_PASSWORDS) {
        test(`shopper cannot sign up with a password that ${passwordCase.reason}`, async ({ authApi }) => {

            const requestBody = validSignUpBody({ password: passwordCase.password, confirmPassword: passwordCase.password })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(422)
            const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
            expect(signUpResponseBody.error).toBe(passwordCase.error)
            expect(signUpResponseBody.code).toBe(passwordCase.code)
            expect(signUpResponseBody.fields?.password).toBe(passwordCase.error)
            expect(signUpResponseBody.rules).toContain(passwordCase.rule)
        })
    }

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

    for (const { reason, acceptTerms } of TERMS_NOT_ACCEPTED) {
        test(`shopper cannot sign up when the terms ${reason}`, async ({ authApi }) => {
            const requestBody = validSignUpBody({ acceptTerms })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(422)
            const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
            expect(signUpResponseBody.error).toBe('You must accept the terms and conditions.')
            expect(signUpResponseBody.code).toBe('validation_failed')
            expect(signUpResponseBody.fields?.acceptTerms).toBe('You must accept the terms and conditions.')
            expect(signUpResponseBody.rules).toHaveLength(0)
        })
    }

    for (const { field, label } of NAME_FIELDS) {
        for (const fieldCase of INVALID_NAMES) {
            test(`shopper cannot sign up with a ${label} that ${fieldCase.reason}`, async ({ authApi }) => {
                const requestBody = validSignUpBody({ [field]: fieldCase.name })
                const signUpResponse = await authApi.signUp(requestBody)

                expect(signUpResponse.status(), await signUpResponse.text()).toBe(422)
                const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
                expect(signUpResponseBody.error).toBe(fieldCase.error(label))
                expect(signUpResponseBody.code).toBe(fieldCase.code)
                expect(signUpResponseBody.fields?.[field]).toBe(fieldCase.error(label))
                expect(signUpResponseBody.rules).toHaveLength(0)
            })
        }
    }

    for (const emailCase of INVALID_EMAILS) {
        test(`shopper cannot sign up with an email that ${emailCase.reason}`, async ({ authApi }) => {
            const requestBody = validSignUpBody({ email: emailCase.email })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(422)
            const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
            expect(signUpResponseBody.error).toBe(emailCase.error)
            expect(signUpResponseBody.code).toBe(emailCase.code)
            expect(signUpResponseBody.fields?.email).toBe(emailCase.error)
            expect(signUpResponseBody.rules).toHaveLength(0)
        })
    }

    test('shopper cannot sign up with a password that contains the email name', async ({ authApi }) => {

        const emailName = 'jamie123'
        const password = emailName + '!X'
        const requestBody = validSignUpBody({
            email: `${emailName}@example.com`,
            password,
            confirmPassword: password
        })

        const signUpResponse = await authApi.signUp(requestBody)

        expect(signUpResponse.status(), await signUpResponse.text()).toBe(422)
        const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
        expect(signUpResponseBody.error).toBe('Password must not contain your e-mail name.')
        expect(signUpResponseBody.code).toBe('validation_failed')
        expect(signUpResponseBody.fields?.password).toBe('Password must not contain your e-mail name.')
        expect(signUpResponseBody.rules).toContain('email')
    })

    for (const { field, error, code, rules } of MISSING_FIELDS) {
        test(`shopper cannot sign up when ${field} is missing`, async ({ authApi }) => {

            const requestBody = validSignUpBody({ [field]: undefined })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(422)
            const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
            expect(signUpResponseBody.error).toBe(error)
            expect(signUpResponseBody.code).toBe(code)
            expect(signUpResponseBody.fields?.[field]).toBe(error)
            expect(signUpResponseBody.rules).toEqual(rules)
        })
    }
})