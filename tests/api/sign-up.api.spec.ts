import type { ContinueWithNorthWindResponses, SignUpResponses } from '../../api/auth.api'
import { test, expect } from '../../fixtures/api.fixture'
import { northWindAuthorizeParams, validSignUpBody } from '../../factories/sign-up.factory'
import { NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT } from '../../test-data/accounts'


test.describe('Successful sign up', { tag: '@smoke' }, () => {
    test('new shopper can register with valid details', async ({ authApi, createdUserIds }) => {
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

    test('new shopper can register with NorthWind account', async ({ authApi, northWindIdApi, createdUserIds }) => {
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
    test('', async () => {

    })
})