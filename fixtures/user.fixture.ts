import { test as base, expect } from '@playwright/test'
import { type CreateUserBody, type CreateUserResponses, TestFixturesApi } from '../api/test-fixtures.api'
import { validSignUpBody } from '../factories/sign-up.factory'

export const test = base.extend<{
    createdUserIds: number[]
    createUser: (overrides?: CreateUserBody) => Promise<CreateUserResponses[201]>
}>({
    createdUserIds: async ({ request }, use) => {
        const ids: number[] = []
        await use(ids)
        const testFixturesApi = new TestFixturesApi(request)
        for (const id of ids) {
            const response = await testFixturesApi.deleteUser(id)
            expect([204, 404]).toContain(response.status())
        }
    },
    createUser: async ({ request, createdUserIds }, use) => {
        const testFixturesApi = new TestFixturesApi(request)
        await use(async (overrides = {}) => {
            const { email, password, firstName, lastName } = validSignUpBody()
            const response = await testFixturesApi.createUser({ email, password, firstName, lastName, ...overrides })
            expect(response.status(), await response.text()).toBe(201)
            const user: CreateUserResponses[201] = await response.json()
            createdUserIds.push(user.id)
            return user
        })
    },
})
