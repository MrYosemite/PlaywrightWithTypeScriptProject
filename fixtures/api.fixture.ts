import { expect } from '@playwright/test'
import { test as base } from './user.fixture'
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
