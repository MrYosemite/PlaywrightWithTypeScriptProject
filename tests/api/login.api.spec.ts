import type { GetMyProfileResponses, LoginResponses } from '../../api/auth.api'
import { validLoginBody } from '../../factories/login.factory'
import { expect, test } from '../../fixtures/api.fixture'
import { CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS } from '../../test-data/accounts'
import { HTTP_STATUS } from '../../test-data/http-status'
import { VALID_LOGIN_EMAILS } from '../../test-data/login-rules'


test.describe('Successful login', () => {

    for (const loginEmail of VALID_LOGIN_EMAILS) {
        test(`user should be able to log in with an email that ${loginEmail.reason}`, async ({ authApi }) => {
            const requestBody = validLoginBody({ email: loginEmail.changeEmail(CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS.email) })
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
})