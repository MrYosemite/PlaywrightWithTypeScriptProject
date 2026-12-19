import { test, expect } from '../../fixtures/api.fixture'
import type { CheckEmailAvailabilityResponses, SignUpBody } from '../../api/auth.api'
import { randomUUID } from 'node:crypto'

test('check auth', async ({ authApi }) => {
    const response = await authApi.checkEmailAvailability('fsda@gmail.com')
    expect(response.status()).toBe(200)
    const responseBody: CheckEmailAvailabilityResponses[200] = await response.json()
    console.log(responseBody.available)
})

test('succesfull sign up', async ({ authApi, usersApi }) => {
    const requestBody: SignUpBody = {
        firstName: 'Jamie',
        lastName: 'Reed',
        email: `shoplab-${randomUUID()}@example.test`,
        password: '!R0cktr0n!',
        confirmPassword: '!R0cktr0n!',
        acceptTerms: true,
    }

    const response = await authApi.signUp(requestBody)
    const status = response.status()
    expect(status, status === 201 ? undefined : await response.text()).toBe(201)

    const deletionResponse = await usersApi.deleteAccount({ password: '!R0cktr0n!' })
    expect(deletionResponse.status()).toBe(202)
})