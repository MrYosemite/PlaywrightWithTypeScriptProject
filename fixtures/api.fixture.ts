import { test as base, expect } from '@playwright/test'
import { AuthApi } from '../api/auth.api'
import { CartApi } from '../api/cart.api'
import { UsersApi } from '../api/users.api'
import { CatalogueApi } from '../api/catalogue.api'
import { type GetVersionResponses, TestFixturesApi } from '../api/test-fixtures.api'
import { NorthWindIdApi } from '../api/northwind-id.api'

export const test = base.extend<{
    authApi: AuthApi
    cartApi: CartApi
    usersApi: UsersApi
    productApi: CatalogueApi
    createdUserIds: number[]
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
