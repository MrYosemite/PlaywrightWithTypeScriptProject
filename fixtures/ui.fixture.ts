import { expect } from '@playwright/test'
import { test as base } from './user.fixture'
import { CartPage } from '../pages/cart.page'
import { ProductPage } from '../pages/product.page'
import { MainPage } from '../pages/main.page'
import { AccountAddressesPage } from '../pages/account/account-addresses.page'
import { AccountDevicesPage } from '../pages/account/account-devices.page'
import { AccountNotificationsPage } from '../pages/account/account-notifications.page'
import { AccountOrdersPage } from '../pages/account/account-orders.page'
import { AccountPaymentMethodsPage } from '../pages/account/account-payment-methods.page'
import { AccountPrivacyPage } from '../pages/account/account-privacy.page'
import { AccountProfilePage } from '../pages/account/account-profile.page'
import { AccountSecurityPage } from '../pages/account/account-security.page'
import { AccountWishlistPage } from '../pages/account/account-wishlist.page'
import { CreateAccountPage } from '../pages/create-account.page'
import { ProductsPage } from '../pages/products.page'
import { SignInPage } from '../pages/sign-in.page'
import { CartApi, type AddItemResponses } from '../api/cart.api'
import { WIRELESS_MOUSE } from '../test-data/products'
import { type ListUsersResponses, TestFixturesApi } from '../api/test-fixtures.api'
import { HTTP_STATUS } from '../test-data/http-status'

export const test = base.extend<{
    cartPage: CartPage
    productPage: ProductPage
    cartPageWithMouse: CartPage
    mainPage: MainPage
    accountAddressesPage: AccountAddressesPage
    accountDevicesPage: AccountDevicesPage
    accountNotificationsPage: AccountNotificationsPage
    accountOrdersPage: AccountOrdersPage
    accountPaymentMethodsPage: AccountPaymentMethodsPage
    accountPrivacyPage: AccountPrivacyPage
    accountProfilePage: AccountProfilePage
    accountSecurityPage: AccountSecurityPage
    accountWishlistPage: AccountWishlistPage
    createAccountPage: CreateAccountPage
    productsPage: ProductsPage
    signInPage: SignInPage
    createdUserEmails: string[]
}>({
    mainPage: async ({ page }, use) => {
        const mainPage = new MainPage(page)
        await use(mainPage)
    },
    cartPage: async ({ page }, use) => {
        const cartPage = new CartPage(page)
        await use(cartPage)
    },
    productPage: async ({ page }, use) => {
        const productPage = new ProductPage(page)
        await use(productPage)
    },
    accountAddressesPage: async ({ page }, use) => {
        await use(new AccountAddressesPage(page))
    },
    accountDevicesPage: async ({ page }, use) => {
        await use(new AccountDevicesPage(page))
    },
    accountNotificationsPage: async ({ page }, use) => {
        await use(new AccountNotificationsPage(page))
    },
    accountOrdersPage: async ({ page }, use) => {
        await use(new AccountOrdersPage(page))
    },
    accountPaymentMethodsPage: async ({ page }, use) => {
        await use(new AccountPaymentMethodsPage(page))
    },
    accountPrivacyPage: async ({ page }, use) => {
        await use(new AccountPrivacyPage(page))
    },
    accountProfilePage: async ({ page }, use) => {
        await use(new AccountProfilePage(page))
    },
    accountSecurityPage: async ({ page }, use) => {
        await use(new AccountSecurityPage(page))
    },
    accountWishlistPage: async ({ page }, use) => {
        await use(new AccountWishlistPage(page))
    },
    createAccountPage: async ({ page }, use) => {
        await use(new CreateAccountPage(page))
    },
    productsPage: async ({ page }, use) => {
        await use(new ProductsPage(page))
    },
    signInPage: async ({ page }, use) => {
        await use(new SignInPage(page))
    },
    cartPageWithMouse: async ({ page, cartPage }, use) => {
        const cartApi = new CartApi(page.request)
        const response = await cartApi.addItem({ productId: WIRELESS_MOUSE.id, quantity: 1 })
        expect(response.status()).toBe(HTTP_STATUS.created)
        const responseBody: AddItemResponses[201] = await response.json()
        expect(responseBody.count).toBe(1)
        expect(responseBody.items).toMatchObject([
            { productId: WIRELESS_MOUSE.id, name: WIRELESS_MOUSE.name, quantity: 1 },
        ])
        await cartPage.open()
        await use(cartPage)
    },
    createdUserEmails: async ({ request }, use) => {
        const emails: string[] = []
        await use(emails)

        const testFixturesApi = new TestFixturesApi(request)
        const listResponse = await testFixturesApi.listUsers()
        expect(listResponse.status()).toBe(HTTP_STATUS.ok)
        const users: ListUsersResponses[200] = await listResponse.json()
        for (const user of users.filter(({ email }) => emails.includes(email))) {
            const response = await testFixturesApi.deleteUser(user.id)
            expect([HTTP_STATUS.noContent, HTTP_STATUS.notFound]).toContain(response.status())
        }
    },
})

export { expect } from '@playwright/test'
