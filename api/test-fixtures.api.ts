import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses } from './generated/api-types'
import type { PublicV1 } from './generated/shoplab-api-types'
import type { AddItemBody, GetItemsResponses } from './cart.api'

const VERSION_PATH = '/version'
const TEST_RESET_PATH = '/test/reset'
const TEST_SCENARIOS_PATH = '/test/scenarios'
const TEST_STATE_PATH = '/test/state'
const TEST_USERS_ID_UNLOCK_PATH = '/test/users/{id}/unlock'
const TEST_SESSIONS_EXPIRE_PATH = '/test/sessions/expire'
const TEST_NAMESPACES_PATH = '/test/namespaces'
const TEST_NAMESPACES_ID_PATH = '/test/namespaces/{id}'
const TEST_NAMESPACES_ID_COOKIE_PATH = '/test/namespaces/{id}/cookie'
const TEST_USERS_PATH = '/test/users'
const TEST_USERS_ID_PATH = '/test/users/{id}'
const TEST_SESSIONS_PATH = '/test/sessions'
const TEST_SESSIONS_SID_PATH = '/test/sessions/{sid}'
const TEST_CARTS_PATH = '/test/carts'
const TEST_CARTS_SID_PATH = '/test/carts/{sid}'
const TEST_PRODUCTS_PATH = '/test/products'
const TEST_PRODUCTS_ID_PATH = '/test/products/{id}'
const TEST_ORDERS_PATH = '/test/orders'
const TEST_ORDERS_ID_PATH = '/test/orders/{id}'

type TestNamespace = {
    id: string
    name: string
    prefix: string
    createdAt: string
    expiresAt: string
    clock: string
    flags: Record<string, unknown>
    bugs: string[]
    latencyRules: number
    faultRules: number
    records: Record<string, number>
}
type TestUser = PublicV1.Schemas["User"] & { namespace: string | null }
type TestSessionCookie = { name: "sid"; value: string; path: "/"; httpOnly: true; sameSite: "Lax"; maxAge?: number }
type EnrolledTestMfa =
    | { method: "totp"; secret: string; otpauthUrl: string; recoveryCodes: string[] }
    | { method: "sms"; phone: string; recoveryCodes: string[] }


type GetVersionOperation = `GET ${typeof VERSION_PATH}`
export type GetVersionResponses = JsonResponses<'test', GetVersionOperation>

type ResetOperation = `POST ${typeof TEST_RESET_PATH}`
export type ResetBody = JsonRequest<'test', ResetOperation>
export type ResetResponses = JsonResponses<'test', ResetOperation>

type ListScenariosOperation = `GET ${typeof TEST_SCENARIOS_PATH}`
export type ListScenariosResponses = JsonResponses<'test', ListScenariosOperation>

type GetStateOperation = `GET ${typeof TEST_STATE_PATH}`
export type GetStateResponses = JsonResponses<'test', GetStateOperation>

type UnlockUserOperation = `POST ${typeof TEST_USERS_ID_UNLOCK_PATH}`
export type UnlockUserResponses = JsonResponses<'test', UnlockUserOperation>

type ExpireSessionsOperation = `POST ${typeof TEST_SESSIONS_EXPIRE_PATH}`
export type ExpireSessionsResponses = JsonResponses<'test', ExpireSessionsOperation>

type CreateNamespaceOperation = `POST ${typeof TEST_NAMESPACES_PATH}`
// Request fields come from the ShopLab handler.
export type CreateNamespaceBody = { name: string; ttlSeconds?: number }
// Response verified against the ShopLab handler and its serializer.
export type CreateNamespaceResponses = Omit<JsonResponses<'test', CreateNamespaceOperation>, 200> & { 201: TestNamespace }

type ListNamespacesOperation = `GET ${typeof TEST_NAMESPACES_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListNamespacesResponses = Omit<JsonResponses<'test', ListNamespacesOperation>, 200> & { 200: TestNamespace[] }

type GetNamespaceOperation = `GET ${typeof TEST_NAMESPACES_ID_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetNamespaceResponses = Omit<JsonResponses<'test', GetNamespaceOperation>, 200> & { 200: TestNamespace }

type DeleteNamespaceOperation = `DELETE ${typeof TEST_NAMESPACES_ID_PATH}`
export type DeleteNamespaceResponses = JsonResponses<'test', DeleteNamespaceOperation>

type SetNamespaceCookieOperation = `POST ${typeof TEST_NAMESPACES_ID_COOKIE_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type SetNamespaceCookieResponses = Omit<JsonResponses<'test', SetNamespaceCookieOperation>, 200> & { 200: { name: "sl_ns"; value: string; path: "/"; httpOnly: false; sameSite: "Lax" } }

type CreateUserOperation = `POST ${typeof TEST_USERS_PATH}`
// Request fields come from the ShopLab handler.
export type CreateUserBody = { email?: string; role?: string; status?: "active" | "locked" | "disabled" | "unverified"; password?: string; mfa?: "totp" | "sms"; phone?: string; firstName?: string; lastName?: string; displayName?: string; verified?: boolean; withAddress?: boolean | { line1?: string; city?: string; postalCode?: string; country?: string }; withWishlist?: number[]; withOrders?: (Partial<Pick<CreateOrderBody, "status" | "items" | "country">>)[] }
// Response verified against the ShopLab handler and its serializer.
export type CreateUserResponses = Omit<JsonResponses<'test', CreateUserOperation>, 201> & { 201: TestUser & { password: string; addressIds?: number[]; orderIds?: number[]; mfa?: EnrolledTestMfa } }

type ListUsersOperation = `GET ${typeof TEST_USERS_PATH}`
export type ListUsersParams = { namespace?: string }
// Response verified against the ShopLab handler and its serializer.
export type ListUsersResponses = Omit<JsonResponses<'test', ListUsersOperation>, 200> & { 200: TestUser[] }

type GetUserOperation = `GET ${typeof TEST_USERS_ID_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetUserResponses = Omit<JsonResponses<'test', GetUserOperation>, 200> & { 200: TestUser }

type DeleteUserOperation = `DELETE ${typeof TEST_USERS_ID_PATH}`
export type DeleteUserResponses = JsonResponses<'test', DeleteUserOperation>

type CreateSessionOperation = `POST ${typeof TEST_SESSIONS_PATH}`
// Request fields come from the ShopLab handler.
export type CreateSessionBody = { userId: number; remember?: boolean }
// Response verified against the ShopLab handler and its serializer.
export type CreateSessionResponses = Omit<JsonResponses<'test', CreateSessionOperation>, 200> & { 201: { sid: string; userId: number; accessToken: string; refreshToken: string; expiresIn: number; cookie: TestSessionCookie; setCookie: string } }

type DeleteSessionOperation = `DELETE ${typeof TEST_SESSIONS_SID_PATH}`
export type DeleteSessionResponses = JsonResponses<'test', DeleteSessionOperation>

type CreateCartOperation = `POST ${typeof TEST_CARTS_PATH}`
// Request fields come from the ShopLab handler.
export type CreateCartBody = { sessionId?: string; items: AddItemBody[]; promo?: string }
// Response verified against the ShopLab handler and its serializer.
export type CreateCartResponses = Omit<JsonResponses<'test', CreateCartOperation>, 200> & { 201: { sessionId: string; cart: GetItemsResponses[200]; cookie: TestSessionCookie } }

type ClearCartOperation = `DELETE ${typeof TEST_CARTS_SID_PATH}`
export type ClearCartResponses = JsonResponses<'test', ClearCartOperation>

type CreateProductOperation = `POST ${typeof TEST_PRODUCTS_PATH}`
// Request fields come from the ShopLab handler.
export type CreateProductBody = { name: string; price: number; stock?: number; category?: string; description?: string; options?: { name: string; values: string[] }[] }
// Response verified against the ShopLab handler and its serializer.
export type CreateProductResponses = Omit<JsonResponses<'test', CreateProductOperation>, 200> & { 201: PublicV1.Schemas["Product"] & { namespace: string | null } }

type DeleteProductOperation = `DELETE ${typeof TEST_PRODUCTS_ID_PATH}`
export type DeleteProductResponses = JsonResponses<'test', DeleteProductOperation>

type CreateOrderOperation = `POST ${typeof TEST_ORDERS_PATH}`
export type CreateOrderBody = JsonRequest<'test', CreateOrderOperation>
// Response verified against the ShopLab handler and its serializer.
export type CreateOrderResponses = Omit<JsonResponses<'test', CreateOrderOperation>, 201> & { 201: PublicV1.Schemas["Order"] }

type ListOrdersOperation = `GET ${typeof TEST_ORDERS_PATH}`
export type ListOrdersParams = { namespace?: string }
// Response verified against the ShopLab handler and its serializer.
export type ListOrdersResponses = Omit<JsonResponses<'test', ListOrdersOperation>, 200> & { 200: (PublicV1.Schemas["Order"] & { namespace: string | null })[] }

type DeleteOrderOperation = `DELETE ${typeof TEST_ORDERS_ID_PATH}`
export type DeleteOrderResponses = JsonResponses<'test', DeleteOrderOperation>

export class TestFixturesApi {
    constructor(private readonly request: APIRequestContext) {}

    getVersion(): Promise<APIResponse> {
        return this.request.get(VERSION_PATH)
    }

    reset(body?: ResetBody): Promise<APIResponse> {
        return this.request.post(TEST_RESET_PATH, { data: body })
    }

    listScenarios(): Promise<APIResponse> {
        return this.request.get(TEST_SCENARIOS_PATH)
    }

    getState(): Promise<APIResponse> {
        return this.request.get(TEST_STATE_PATH)
    }

    unlockUser(id: number | string): Promise<APIResponse> {
        return this.request.post(TEST_USERS_ID_UNLOCK_PATH.replace('{id}', encodeURIComponent(id)))
    }

    expireSessions(): Promise<APIResponse> {
        return this.request.post(TEST_SESSIONS_EXPIRE_PATH)
    }

    createNamespace(body: CreateNamespaceBody): Promise<APIResponse> {
        return this.request.post(TEST_NAMESPACES_PATH, { data: body })
    }

    listNamespaces(): Promise<APIResponse> {
        return this.request.get(TEST_NAMESPACES_PATH)
    }

    getNamespace(id: string): Promise<APIResponse> {
        return this.request.get(TEST_NAMESPACES_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    deleteNamespace(id: string): Promise<APIResponse> {
        return this.request.delete(TEST_NAMESPACES_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    setNamespaceCookie(id: string): Promise<APIResponse> {
        return this.request.post(TEST_NAMESPACES_ID_COOKIE_PATH.replace('{id}', encodeURIComponent(id)))
    }

    createUser(body: CreateUserBody): Promise<APIResponse> {
        return this.request.post(TEST_USERS_PATH, { data: body })
    }

    listUsers(params?: ListUsersParams): Promise<APIResponse> {
        return this.request.get(TEST_USERS_PATH, { params })
    }

    getUser(id: number | string): Promise<APIResponse> {
        return this.request.get(TEST_USERS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    deleteUser(id: number | string): Promise<APIResponse> {
        return this.request.delete(TEST_USERS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    createSession(body: CreateSessionBody): Promise<APIResponse> {
        return this.request.post(TEST_SESSIONS_PATH, { data: body })
    }

    deleteSession(sid: string): Promise<APIResponse> {
        return this.request.delete(TEST_SESSIONS_SID_PATH.replace('{sid}', encodeURIComponent(sid)))
    }

    createCart(body: CreateCartBody): Promise<APIResponse> {
        return this.request.post(TEST_CARTS_PATH, { data: body })
    }

    clearCart(sid: string): Promise<APIResponse> {
        return this.request.delete(TEST_CARTS_SID_PATH.replace('{sid}', encodeURIComponent(sid)))
    }

    createProduct(body: CreateProductBody): Promise<APIResponse> {
        return this.request.post(TEST_PRODUCTS_PATH, { data: body })
    }

    deleteProduct(id: number | string): Promise<APIResponse> {
        return this.request.delete(TEST_PRODUCTS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    createOrder(body: CreateOrderBody): Promise<APIResponse> {
        return this.request.post(TEST_ORDERS_PATH, { data: body })
    }

    listOrders(params?: ListOrdersParams): Promise<APIResponse> {
        return this.request.get(TEST_ORDERS_PATH, { params })
    }

    deleteOrder(id: number | string): Promise<APIResponse> {
        return this.request.delete(TEST_ORDERS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }
}
