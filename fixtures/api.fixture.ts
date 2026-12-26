import { test as base, expect } from '@playwright/test'
import { AuthApi } from '../api/auth.api'
import { CartApi } from '../api/cart.api'
import { UsersApi } from '../api/users.api'
import { CatalogueApi } from '../api/catalogue.api'
import { type CreateUserBody, type CreateUserResponses, type GetVersionResponses, TestFixturesApi } from '../api/test-fixtures.api'
import { NorthWindIdApi } from '../api/northwind-id.api'
import { validSignUpBody } from '../factories/sign-up.factory'

export const test = base.extend<{
    authApi: AuthApi
    cartApi: CartApi
    usersApi: UsersApi
    productApi: CatalogueApi
    createdUserIds: number[]
    createUser: (overrides?: CreateUserBody) => Promise<CreateUserResponses[201]>
    northWindIdApi: NorthWindIdApi
}>({
    authApi: async ({ request }, use) => {
        const authApi = new AuthApi(request)
        await use(authApi)
    },
    cartApi: async ({ request }, use) => {
        const cartApi = new CartApi(request)
        await use(cartApi)
    },
    usersApi: async ({ request }, use) => {
        const usersApi = new UsersApi(request)
        await use(usersApi)
    },
    productApi: async ({ request }, use) => {
        const productApi = new CatalogueApi(request)
        await use(productApi)
    },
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
    northWindIdApi: async ({ request }, use) => {
        const testFixturesApi = new TestFixturesApi(request)
        const response = await testFixturesApi.getVersion()
        expect(response.status()).toBe(200)
        const responseBody: GetVersionResponses[200] = await response.json()
        const partnerOrigin = responseBody.partnerOrigin
        if (!partnerOrigin) {
            throw new Error('ShopLab is running without the NorthWind partner origin (SHOPLAB_PARTNER_PORT=off)')
        }
        const northWindIdApi = new NorthWindIdApi(request, partnerOrigin)
        await use(northWindIdApi)
    },
})

export { expect } from '@playwright/test'
