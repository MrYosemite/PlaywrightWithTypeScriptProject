import type { ContinueWithNorthWindResponses, GetMyProfileResponses, SignUpResponses } from '../../api/auth.api'
import { northWindAuthorizeParams, validSignUpBody } from '../../factories/sign-up.factory'
import { expect, test } from '../../fixtures/api.fixture'
import { NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT } from '../../test-data/accounts'
import { HTTP_STATUS } from '../../test-data/http-status'
import {
    DUPLICATE_EMAIL,
    INVALID_EMAILS,
    INVALID_NAMES,
    INVALID_PASSWORDS,
    MISMATCHED_CONFIRM_PASSWORD,
    MISSING_FIELDS,
    NAME_FIELDS,
    NEW_NORTHWIND_USER,
    NEW_USER,
    PASSWORD_WITH_EMAIL_NAME,
    TERMS_NOT_ACCEPTED,
    VALID_EMAILS,
    VALID_NAMES,
    VALID_PASSWORDS,
} from '../../test-data/sign-up-rules'

test.describe('Successful sign up', { tag: '@sign-up' }, () => {

    test('new shopper can sign up with valid details', { tag: '@smoke' }, async ({ authApi, createdUserIds }) => {

        const requestBody = validSignUpBody()
        const response = await authApi.signUp(requestBody)
        expect(response.status(), await response.text()).toBe(HTTP_STATUS.created)
        const signUpResponseBody: SignUpResponses[201] = await response.json()

        const user = signUpResponseBody.user
        createdUserIds.push(user.id)

        expect(user.email).toBe(requestBody.email)
        expect(user.firstName).toBe(requestBody.firstName)
        expect(user.lastName).toBe(requestBody.lastName)
        expect(user.role).toBe(NEW_USER.role)
        expect(typeof user.id).toBe(NEW_USER.idType)
    })

    test('new shopper is signed in after signing up', { tag: '@smoke' }, async ({ authApi, createdUserIds }) => {

        const signUpResponse = await authApi.signUp(validSignUpBody())
        expect(signUpResponse.status(), await signUpResponse.text()).toBe(HTTP_STATUS.created)
        const signUpResponseBody: SignUpResponses[201] = await signUpResponse.json()
        const user = signUpResponseBody.user
        createdUserIds.push(user.id)

        const signedInUserResponse = await authApi.getSignedInUser()
        expect(signedInUserResponse.status(), await signedInUserResponse.text()).toBe(HTTP_STATUS.ok)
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
        expect(signInResponse.status(), await signInResponse.text()).toBe(HTTP_STATUS.seeOther)

        const consentResponse = await northWindIdApi.answerConsent({ ...params, decision: 'allow' })
        expect(consentResponse.status(), await consentResponse.text()).toBe(HTTP_STATUS.seeOther)
        const location = consentResponse.headers()['location']
        const code = new URL(location).searchParams.get('code')
        if (!code) {
            throw new Error(`NorthWind returned no code: ${location}`)
        }

        const continueWithNorthWindIdResponse = await authApi.continueWithNorthWindId({ code, state: params.state })
        expect(continueWithNorthWindIdResponse.status(), await continueWithNorthWindIdResponse.text()).toBe(HTTP_STATUS.ok)

        const continueWithNorthWindResponseBody: ContinueWithNorthWindResponses[200] = await continueWithNorthWindIdResponse.json()
        createdUserIds.push(continueWithNorthWindResponseBody.user.id)
        expect(typeof continueWithNorthWindResponseBody.user.id).toBe(NEW_NORTHWIND_USER.idType)
        expect(continueWithNorthWindResponseBody.user.name).toBe(NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT.firstName)
        expect(continueWithNorthWindResponseBody.user.email).toBe(NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT.email)
        expect(continueWithNorthWindResponseBody.created).toBe(NEW_NORTHWIND_USER.created)
        expect(continueWithNorthWindResponseBody.provider).toBe(NEW_NORTHWIND_USER.provider)
    })

    for (const { reason, password } of VALID_PASSWORDS) {
        test(`new shopper can sign up with a password that ${reason}`, async ({ authApi, createdUserIds }) => {

            const requestBody = validSignUpBody({ password, confirmPassword: password })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(HTTP_STATUS.created)
            const signUpResponseBody: SignUpResponses[201] = await signUpResponse.json()
            const user = signUpResponseBody.user
            createdUserIds.push(user.id)
        })
    }

    for (const { field, label } of NAME_FIELDS) {
        for (const { reason, name } of VALID_NAMES) {
            test(`new shopper can sign up with a ${label} that ${reason}`, async ({ authApi, createdUserIds }) => {
                const requestBody = validSignUpBody({ [field]: name })
                const signUpResponse = await authApi.signUp(requestBody)

                expect(signUpResponse.status(), await signUpResponse.text()).toBe(HTTP_STATUS.created)
                const signUpResponseBody: SignUpResponses[201] = await signUpResponse.json()
                const user = signUpResponseBody.user
                createdUserIds.push(user.id)
                expect(user[field]).toBe(name.trim())
            })
        }
    }

    for (const { reason, email: createEmail } of VALID_EMAILS) {
        test(`new shopper can sign up with an email that ${reason}`, async ({ authApi, createdUserIds }) => {
            const email = createEmail()
            const requestBody = validSignUpBody({ email })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(HTTP_STATUS.created)
            const signUpResponseBody: SignUpResponses[201] = await signUpResponse.json()
            const user = signUpResponseBody.user
            createdUserIds.push(user.id)
            expect(user.email).toBe(email.toLowerCase())
        })
    }
})

test.describe('Unsuccessful sign up', { tag: '@sign-up' }, () => {
    test('shopper cannot sign up with an email that is already registered', async ({ authApi, createdUserIds }) => {

        const requestBody = validSignUpBody()
        const firstSignUpResponse = await authApi.signUp(requestBody)
        expect(firstSignUpResponse.status(), await firstSignUpResponse.text()).toBe(HTTP_STATUS.created)
        const firstSignUpResponseBody: SignUpResponses[201] = await firstSignUpResponse.json()

        const user = firstSignUpResponseBody.user
        createdUserIds.push(user.id)

        const secondSignUpResponse = await authApi.signUp(requestBody)
        expect(secondSignUpResponse.status(), await secondSignUpResponse.text()).toBe(HTTP_STATUS.conflict)
        const secondSignUpResponseBody: SignUpResponses[409] = await secondSignUpResponse.json()
        expect(secondSignUpResponseBody.error).toBe(DUPLICATE_EMAIL.error)
        expect(secondSignUpResponseBody.code).toBe(DUPLICATE_EMAIL.code)
        expect(secondSignUpResponseBody.fields?.email).toBe(DUPLICATE_EMAIL.error)
    })

    test('shopper cannot sign up with an email that is already registered in different letter case', async ({ authApi, createdUserIds }) => {

        const requestBody = validSignUpBody()
        const firstSignUpResponse = await authApi.signUp(requestBody)
        expect(firstSignUpResponse.status(), await firstSignUpResponse.text()).toBe(HTTP_STATUS.created)
        const firstSignUpResponseBody: SignUpResponses[201] = await firstSignUpResponse.json()

        const user = firstSignUpResponseBody.user
        createdUserIds.push(user.id)

        const secondSignUpResponse = await authApi.signUp({ ...requestBody, email: requestBody.email.toUpperCase() })
        expect(secondSignUpResponse.status(), await secondSignUpResponse.text()).toBe(HTTP_STATUS.conflict)
        const secondSignUpResponseBody: SignUpResponses[409] = await secondSignUpResponse.json()
        expect(secondSignUpResponseBody.error).toBe(DUPLICATE_EMAIL.error)
        expect(secondSignUpResponseBody.code).toBe(DUPLICATE_EMAIL.code)
        expect(secondSignUpResponseBody.fields?.email).toBe(DUPLICATE_EMAIL.error)
    })

    for (const { reason, password, error, code, rule } of INVALID_PASSWORDS) {
        test(`shopper cannot sign up with a password that ${reason}`, async ({ authApi }) => {

            const requestBody = validSignUpBody({ password, confirmPassword: password })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(HTTP_STATUS.unprocessableContent)
            const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
            expect(signUpResponseBody.error).toBe(error)
            expect(signUpResponseBody.code).toBe(code)
            expect(signUpResponseBody.fields?.password).toBe(error)
            expect(signUpResponseBody.rules).toContain(rule)
        })
    }

    test('shopper cannot sign up with a different confirmation password', async ({ authApi }) => {

        const { confirmPassword, error, code, rules } = MISMATCHED_CONFIRM_PASSWORD
        const requestBody = validSignUpBody({ confirmPassword })
        const signUpResponse = await authApi.signUp(requestBody)

        expect(signUpResponse.status(), await signUpResponse.text()).toBe(HTTP_STATUS.unprocessableContent)
        const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
        expect(signUpResponseBody.error).toBe(error)
        expect(signUpResponseBody.code).toBe(code)
        expect(signUpResponseBody.fields?.confirmPassword).toBe(error)
        expect(signUpResponseBody.rules).toEqual(rules)
    })

    for (const { reason, acceptTerms, error, code, rules } of TERMS_NOT_ACCEPTED) {
        test(`shopper cannot sign up when the terms ${reason}`, async ({ authApi }) => {
            const requestBody = validSignUpBody({ acceptTerms })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(HTTP_STATUS.unprocessableContent)
            const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
            expect(signUpResponseBody.error).toBe(error)
            expect(signUpResponseBody.code).toBe(code)
            expect(signUpResponseBody.fields?.acceptTerms).toBe(error)
            expect(signUpResponseBody.rules).toEqual(rules)
        })
    }

    for (const { field, label } of NAME_FIELDS) {
        for (const { reason, name, error, code, rules } of INVALID_NAMES) {
            test(`shopper cannot sign up with a ${label} that ${reason}`, async ({ authApi }) => {
                const requestBody = validSignUpBody({ [field]: name })
                const signUpResponse = await authApi.signUp(requestBody)

                expect(signUpResponse.status(), await signUpResponse.text()).toBe(HTTP_STATUS.unprocessableContent)
                const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
                expect(signUpResponseBody.error).toBe(error(label))
                expect(signUpResponseBody.code).toBe(code)
                expect(signUpResponseBody.fields?.[field]).toBe(error(label))
                expect(signUpResponseBody.rules).toEqual(rules)
            })
        }
    }

    for (const { reason, email, error, code, rules } of INVALID_EMAILS) {
        test(`shopper cannot sign up with an email that ${reason}`, async ({ authApi }) => {
            const requestBody = validSignUpBody({ email })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(HTTP_STATUS.unprocessableContent)
            const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
            expect(signUpResponseBody.error).toBe(error)
            expect(signUpResponseBody.code).toBe(code)
            expect(signUpResponseBody.fields?.email).toBe(error)
            expect(signUpResponseBody.rules).toEqual(rules)
        })
    }

    test('shopper cannot sign up with a password that contains the email name', async ({ authApi }) => {

        const { email, password, error, code, rule } = PASSWORD_WITH_EMAIL_NAME
        const requestBody = validSignUpBody({ email, password, confirmPassword: password })
        const signUpResponse = await authApi.signUp(requestBody)

        expect(signUpResponse.status(), await signUpResponse.text()).toBe(HTTP_STATUS.unprocessableContent)
        const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
        expect(signUpResponseBody.error).toBe(error)
        expect(signUpResponseBody.code).toBe(code)
        expect(signUpResponseBody.fields?.password).toBe(error)
        expect(signUpResponseBody.rules).toContain(rule)
    })

    for (const { field, error, code, rules } of MISSING_FIELDS) {
        test(`shopper cannot sign up when ${field} is missing`, async ({ authApi }) => {

            const requestBody = validSignUpBody({ [field]: undefined })
            const signUpResponse = await authApi.signUp(requestBody)

            expect(signUpResponse.status(), await signUpResponse.text()).toBe(HTTP_STATUS.unprocessableContent)
            const signUpResponseBody: SignUpResponses[422] = await signUpResponse.json()
            expect(signUpResponseBody.error).toBe(error)
            expect(signUpResponseBody.code).toBe(code)
            expect(signUpResponseBody.fields?.[field]).toBe(error)
            expect(signUpResponseBody.rules).toEqual(rules)
        })
    }
})
