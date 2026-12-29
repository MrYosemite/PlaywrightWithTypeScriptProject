import type { GetMyProfileResponses, LoginResponses } from '../../api/auth.api'
import { validLoginBody } from '../../factories/login.factory'
import { expect, test } from '../../fixtures/api.fixture'
import { CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS } from '../../test-data/accounts'
import { HTTP_STATUS } from '../../test-data/http-status'
import { ACCOUNT_LOCKOUT, BLOCKED_ACCOUNTS, INVALID_CREDENTIALS, INVALID_CREDENTIALS_ERROR, LOGIN_ROLES, MISSING_CREDENTIALS, MISSING_CREDENTIALS_CODE, NOT_SIGNED_IN, REMEMBER_ME, VALID_LOGIN_EMAILS, WRONG_PASSWORD } from '../../test-data/login-rules'

test.describe('Successful login', { tag: '@login' }, () => {

    for (const { reason, changeEmail } of VALID_LOGIN_EMAILS) {
        test(`user should be able to log in with an email that ${reason}`, async ({ authApi }) => {
            const requestBody = validLoginBody({ email: changeEmail(CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS.email) })
            const response = await authApi.login(requestBody)
            expect(response.status(), await response.text()).toBe(HTTP_STATUS.ok)
            const loginResponseBody: LoginResponses[200] = await response.json()

            if (!('user' in loginResponseBody)) {
                throw new Error('Expected a signed-in user, but ShopLab asked for an MFA code')
            }
            const user = loginResponseBody.user

            expect(user.email).toBe(CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS.email)
            expect(user.firstName).toBe(CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS.firstName)
            expect(user.lastName).toBe(CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS.lastName)
            expect(user.role).toBe(CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS.role)

            const profileResponse = await authApi.getSignedInUser()
            expect(profileResponse.status()).toBe(HTTP_STATUS.ok)
            const profileResponseBody: GetMyProfileResponses[200] = await profileResponse.json()
            expect(profileResponseBody.user.id).toBe(user.id)
        })
    }

    for (const { reason, remember } of REMEMBER_ME.cases) {
        test(`user ${reason}`, async ({ authApi }) => {

            const response = await authApi.login(validLoginBody({ remember }))
            expect(response.status(), await response.text()).toBe(HTTP_STATUS.ok)

            const cookie = response.headers()['set-cookie']
            expect(cookie.includes(REMEMBER_ME.cookieMaxAge)).toBe(remember)
        })
    }

    for (const role of LOGIN_ROLES) {
        test(`user with the ${role} role can log in`, { tag: '@smoke' }, async ({ authApi, createUser }) => {

            const user = await createUser({ role })
            const loginResponse = await authApi.login({ email: user.email, password: user.password })
            expect(loginResponse.status(), await loginResponse.text()).toBe(HTTP_STATUS.ok)

            const profileResponse = await authApi.getSignedInUser()
            expect(profileResponse.status(), await profileResponse.text()).toBe(HTTP_STATUS.ok)

            const profileResponseBody: GetMyProfileResponses[200] = await profileResponse.json()
            expect(profileResponseBody.user.id).toBe(user.id)
            expect(profileResponseBody.user.role).toBe(role)
        })
    }
})

test.describe('Unsuccessful login', { tag: '@login' }, () => {

    for (const { reason, changeCredentials } of INVALID_CREDENTIALS) {
        test(`user cannot log in when ${reason}`, async ({ authApi, createUser }) => {

            const user = await createUser()
            const response = await authApi.login(changeCredentials(user))
            expect(response.status(), await response.text()).toBe(HTTP_STATUS.unauthorized)
            const loginResponseBody: LoginResponses[401] = await response.json()

            expect(loginResponseBody.error).toBe(INVALID_CREDENTIALS_ERROR.error)
            expect(loginResponseBody.code).toBe(INVALID_CREDENTIALS_ERROR.code)

            const profileResponse = await authApi.getSignedInUser()
            expect(profileResponse.status()).toBe(HTTP_STATUS.unauthorized)
        })
    }

    for (const { reason, changes, error, fields } of MISSING_CREDENTIALS) {
        test(`user cannot log in when ${reason}`, async ({ authApi }) => {

            const response = await authApi.login(validLoginBody(changes))
            expect(response.status(), await response.text()).toBe(HTTP_STATUS.unprocessableContent)
            const loginResponseBody: LoginResponses[422] = await response.json()

            expect(loginResponseBody.error).toBe(error)
            expect(loginResponseBody.code).toBe(MISSING_CREDENTIALS_CODE)
            expect(loginResponseBody.fields).toEqual(fields)

            const profileResponse = await authApi.getSignedInUser()
            expect(profileResponse.status()).toBe(HTTP_STATUS.unauthorized)
        })
    }

    test('user account is locked after too many failed logins', async ({ authApi, createUser }) => {

        const user = await createUser()
        const wrongCredentials = { email: user.email, password: WRONG_PASSWORD }

        for (let attempt = 1; attempt < ACCOUNT_LOCKOUT.maxFailedLogins; attempt++) {
            const response = await authApi.login(wrongCredentials)
            expect(response.status(), `attempt ${attempt}`).toBe(HTTP_STATUS.unauthorized)
        }

        const lastResponse = await authApi.login(wrongCredentials)
        expect(lastResponse.status(), await lastResponse.text()).toBe(HTTP_STATUS.locked)
        const lastResponseBody: LoginResponses[423] = await lastResponse.json()

        expect(lastResponseBody.error).toBe(ACCOUNT_LOCKOUT.error)
        expect(lastResponseBody.code).toBe(ACCOUNT_LOCKOUT.code)
        expect(lastResponseBody.retryAfterSeconds).toBe(ACCOUNT_LOCKOUT.retryAfterSeconds)

        const correctPasswordResponse = await authApi.login({ email: user.email, password: user.password })
        expect(correctPasswordResponse.status(), await correctPasswordResponse.text()).toBe(HTTP_STATUS.locked)
    })

    for (const { accountStatus, error, code } of BLOCKED_ACCOUNTS) {
        test(`user cannot log in when the account is ${accountStatus}`, async ({ authApi, createUser }) => {

            const user = await createUser({ status: accountStatus })
            const response = await authApi.login({ email: user.email, password: user.password })
            expect(response.status(), await response.text()).toBe(HTTP_STATUS.forbidden)
            const loginResponseBody: LoginResponses[403] = await response.json()

            expect(loginResponseBody.error).toBe(error)
            expect(loginResponseBody.code).toBe(code)

            const profileResponse = await authApi.getSignedInUser()
            expect(profileResponse.status()).toBe(HTTP_STATUS.unauthorized)
        })
    }

    test('user who has not logged in is not signed in', async ({ authApi }) => {

        const response = await authApi.getSignedInUser()
        expect(response.status()).toBe(HTTP_STATUS.unauthorized)
        const responseBody: GetMyProfileResponses[401] = await response.json()
        expect(responseBody.code).toBe(NOT_SIGNED_IN.code)
        expect(responseBody.error).toBe(NOT_SIGNED_IN.error)
    })
})
