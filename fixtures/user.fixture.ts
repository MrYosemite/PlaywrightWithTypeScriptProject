import { test as base, expect } from '@playwright/test'
import { type CreateUserBody, type CreateUserResponses, TestFixturesApi } from '../api/test-fixtures.api'
import { validSignUpBody } from '../factories/sign-up.factory'
import { HTTP_STATUS } from '../test-data/http-status'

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
            expect([HTTP_STATUS.noContent, HTTP_STATUS.notFound]).toContain(response.status())
        }
    },
    createUser: async ({ request, createdUserIds }, use) => {
        const testFixturesApi = new TestFixturesApi(request)
        await use(async (overrides = {}) => {
            const { email, password, firstName, lastName } = validSignUpBody()
            const response = await testFixturesApi.createUser({ email, password, firstName, lastName, ...overrides })
            expect(response.status(), await response.text()).toBe(HTTP_STATUS.created)
            const user: CreateUserResponses[201] = await response.json()
            createdUserIds.push(user.id)
            return user
        })
    },
})
