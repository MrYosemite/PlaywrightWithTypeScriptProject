import { test as base } from '@playwright/test'
import { AuthApi } from '../api/auth.api'
import { CartApi } from '../api/cart.api'
import { UsersApi } from '../api/users.api'
import { CatalogueApi } from '../api/catalogue.api'

export const test = base.extend<{
    authApi: AuthApi
    cartApi: CartApi
    usersApi: UsersApi
    productApi: CatalogueApi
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
})

export { expect } from '@playwright/test'
