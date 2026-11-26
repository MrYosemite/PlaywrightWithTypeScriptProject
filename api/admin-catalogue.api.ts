import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses, QueryParams } from './generated/api-types'

const ADMIN_PRODUCTS_PATH = '/api/admin/products'
const ADMIN_PRODUCTS_ID_PATH = '/api/admin/products/{id}'
const ADMIN_PRODUCTS_ID_RESTORE_PATH = '/api/admin/products/{id}/restore'
const ADMIN_INVENTORY_ADJUST_PATH = '/api/admin/inventory/adjust'
const ADMIN_SEARCH_STATUS_PATH = '/api/admin/search/status'
const ADMIN_MODERATION_PATH = '/api/admin/moderation'
const ADMIN_MODERATION_ID_PATH = '/api/admin/moderation/{id}'
const ADMIN_PROMOTIONS_PATH = '/api/admin/promotions'

type ModerationItem = {
    id: number
    kind: 'review' | 'question' | 'photo'
    productId: number
    author: string
    rating?: number
    title: string
    body: string
    status: 'pending' | 'approved' | 'rejected'
    submittedAt: string
    reason?: string | null
}

type Promotion = Omit<CreatePromotionResponses[201], "status"> & { status: "active" | "scheduled" | "ended" }

type ListProductsOperation = `GET ${typeof ADMIN_PRODUCTS_PATH}`
export type ListProductsParams = QueryParams<'v1', ListProductsOperation>
export type ListProductsResponses = JsonResponses<'v1', ListProductsOperation>

type CreateProductOperation = `POST ${typeof ADMIN_PRODUCTS_PATH}`
export type CreateProductBody = JsonRequest<'v1', CreateProductOperation>
export type CreateProductResponses = JsonResponses<'v1', CreateProductOperation>

type GetProductOperation = `GET ${typeof ADMIN_PRODUCTS_ID_PATH}`
export type GetProductResponses = JsonResponses<'v1', GetProductOperation>

type ReplaceProductOperation = `PUT ${typeof ADMIN_PRODUCTS_ID_PATH}`
export type ReplaceProductBody = JsonRequest<'v1', ReplaceProductOperation>
export type ReplaceProductResponses = JsonResponses<'v1', ReplaceProductOperation>

type UpdateProductOperation = `PATCH ${typeof ADMIN_PRODUCTS_ID_PATH}`
export type UpdateProductBody = JsonRequest<'v1', UpdateProductOperation>
export type UpdateProductResponses = JsonResponses<'v1', UpdateProductOperation>

type DeleteProductOperation = `DELETE ${typeof ADMIN_PRODUCTS_ID_PATH}`
export type DeleteProductResponses = JsonResponses<'v1', DeleteProductOperation>

type RestoreProductOperation = `POST ${typeof ADMIN_PRODUCTS_ID_RESTORE_PATH}`
export type RestoreProductResponses = JsonResponses<'v1', RestoreProductOperation>

type AdjustInventoryOperation = `POST ${typeof ADMIN_INVENTORY_ADJUST_PATH}`
export type AdjustInventoryBody = JsonRequest<'v1', AdjustInventoryOperation>
export type AdjustInventoryResponses = JsonResponses<'v1', AdjustInventoryOperation>

type GetSearchStatusOperation = `GET ${typeof ADMIN_SEARCH_STATUS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetSearchStatusResponses = Omit<JsonResponses<'v1', GetSearchStatusOperation>, 200> & { 200: { documents: number; pendingDocuments: number; lagMs: number; pending: { productId: number; sku: string; indexedAt?: string }[]; at: string } }

type ListModerationItemsOperation = `GET ${typeof ADMIN_MODERATION_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListModerationItemsResponses = Omit<JsonResponses<'v1', ListModerationItemsOperation>, 200> & { 200: ModerationItem[] }

type ModerateItemOperation = `POST ${typeof ADMIN_MODERATION_ID_PATH}`
// Request fields come from the ShopLab handler.
export type ModerateItemBody = { decision: "approve"; reason?: string } | { decision: "reject"; reason: string }
// Response verified against the ShopLab handler and its serializer.
export type ModerateItemResponses = Omit<JsonResponses<'v1', ModerateItemOperation>, 200> & { 200: ModerationItem }

type ListPromotionsOperation = `GET ${typeof ADMIN_PROMOTIONS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListPromotionsResponses = Omit<JsonResponses<'v1', ListPromotionsOperation>, 200> & { 200: Promotion[] }

type CreatePromotionOperation = `POST ${typeof ADMIN_PROMOTIONS_PATH}`
// Request fields come from the ShopLab handler.
export type CreatePromotionBody = { code: string; percent: number; startsAt: string; endsAt: string; name?: string; timeZone?: string; banner?: string }
// Response verified against the ShopLab handler and its serializer.
export type CreatePromotionResponses = Omit<JsonResponses<'v1', CreatePromotionOperation>, 200> & { 201: { id: number; name: string; code: string; percent: number; startsAt: string; endsAt: string; timeZone: string; banner: string; status: "scheduled" | "active" } }

export class AdminCatalogueApi {
    constructor(private readonly request: APIRequestContext) {}

    listProducts(params?: ListProductsParams): Promise<APIResponse> {
        return this.request.get(ADMIN_PRODUCTS_PATH, { params })
    }

    createProduct(body: CreateProductBody): Promise<APIResponse> {
        return this.request.post(ADMIN_PRODUCTS_PATH, { data: body })
    }

    getProduct(id: number | string): Promise<APIResponse> {
        return this.request.get(ADMIN_PRODUCTS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    replaceProduct(id: number | string, body: ReplaceProductBody, etag: string): Promise<APIResponse> {
        return this.request.put(ADMIN_PRODUCTS_ID_PATH.replace('{id}', encodeURIComponent(id)), { data: body, headers: { 'If-Match': etag } })
    }

    updateProduct(id: number | string, body: UpdateProductBody, etag: string): Promise<APIResponse> {
        return this.request.patch(ADMIN_PRODUCTS_ID_PATH.replace('{id}', encodeURIComponent(id)), { data: body, headers: { 'If-Match': etag } })
    }

    deleteProduct(id: number | string): Promise<APIResponse> {
        return this.request.delete(ADMIN_PRODUCTS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    restoreProduct(id: number | string): Promise<APIResponse> {
        return this.request.post(ADMIN_PRODUCTS_ID_RESTORE_PATH.replace('{id}', encodeURIComponent(id)))
    }

    adjustInventory(body: AdjustInventoryBody): Promise<APIResponse> {
        return this.request.post(ADMIN_INVENTORY_ADJUST_PATH, { data: body })
    }

    getSearchStatus(): Promise<APIResponse> {
        return this.request.get(ADMIN_SEARCH_STATUS_PATH)
    }

    listModerationItems(): Promise<APIResponse> {
        return this.request.get(ADMIN_MODERATION_PATH)
    }

    moderateItem(id: number | string, body: ModerateItemBody): Promise<APIResponse> {
        return this.request.post(ADMIN_MODERATION_ID_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    listPromotions(): Promise<APIResponse> {
        return this.request.get(ADMIN_PROMOTIONS_PATH)
    }

    createPromotion(body: CreatePromotionBody): Promise<APIResponse> {
        return this.request.post(ADMIN_PROMOTIONS_PATH, { data: body })
    }
}
