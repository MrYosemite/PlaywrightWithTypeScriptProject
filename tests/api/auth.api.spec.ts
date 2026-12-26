import { test, expect } from '../../fixtures/api.fixture'
import type { CheckEmailAvailabilityResponses } from '../../api/auth.api'

test('check auth', async ({ authApi }) => {
    const response = await authApi.checkEmailAvailability('fsda@gmail.com')
    expect(response.status()).toBe(200)
    const responseBody: CheckEmailAvailabilityResponses[200] = await response.json()
    console.log(responseBody.available)
    const x: number = 'hello'
})
