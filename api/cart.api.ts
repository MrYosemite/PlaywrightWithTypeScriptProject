import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses } from './generated/api-types'

const CART_PATH = '/api/cart'
const CART_ITEMS_PATH = '/api/cart/items'
const CART_ITEMS_LINEID_PATH = '/api/cart/items/{lineId}'
const CART_PROMO_PATH = '/api/cart/promo'
const CART_GIFT_OPTIONS_PATH = '/api/cart/gift-options'

type GetItemsOperation = `GET ${typeof CART_PATH}`
export type GetItemsResponses = JsonResponses<'v1', GetItemsOperation>

type ClearCartOperation = `DELETE ${typeof CART_PATH}`
export type ClearCartResponses = JsonResponses<'v1', ClearCartOperation>

type AddItemOperation = `POST ${typeof CART_ITEMS_PATH}`
export type AddItemBody = JsonRequest<'v1', AddItemOperation>
export type AddItemResponses = JsonResponses<'v1', AddItemOperation>

type UpdateItemQuantityOperation = `PATCH ${typeof CART_ITEMS_LINEID_PATH}`
export type UpdateItemQuantityBody = JsonRequest<'v1', UpdateItemQuantityOperation>
export type UpdateItemQuantityResponses = JsonResponses<'v1', UpdateItemQuantityOperation>

type RemoveItemOperation = `DELETE ${typeof CART_ITEMS_LINEID_PATH}`
export type RemoveItemResponses = JsonResponses<'v1', RemoveItemOperation>

type ApplyPromoOperation = `POST ${typeof CART_PROMO_PATH}`
export type ApplyPromoBody = JsonRequest<'v1', ApplyPromoOperation>
export type ApplyPromoResponses = JsonResponses<'v1', ApplyPromoOperation>

type RemovePromoOperation = `DELETE ${typeof CART_PROMO_PATH}`
export type RemovePromoResponses = JsonResponses<'v1', RemovePromoOperation>

type GetGiftOptionsOperation = `GET ${typeof CART_GIFT_OPTIONS_PATH}`
export type GetGiftOptionsResponses = JsonResponses<'v1', GetGiftOptionsOperation>

type SetGiftOptionsOperation = `PUT ${typeof CART_GIFT_OPTIONS_PATH}`
export type SetGiftOptionsBody = JsonRequest<'v1', SetGiftOptionsOperation>
export type SetGiftOptionsResponses = JsonResponses<'v1', SetGiftOptionsOperation>

export type AddCartItemRequest = AddItemBody
export type AddCartItemResponse = AddItemResponses[201]
export type CartItemsResponse = GetItemsResponses[200]
export type AddCartItemResponseCartItem = AddCartItemResponse["items"][number]
export type CartItem = CartItemsResponse["items"][number]

export class CartApi {
    constructor(private readonly request: APIRequestContext) {}

    getItems(): Promise<APIResponse> {
        return this.request.get(CART_PATH)
    }

    clearCart(): Promise<APIResponse> {
        return this.request.delete(CART_PATH)
    }

    addItem(body: AddItemBody): Promise<APIResponse> {
        return this.request.post(CART_ITEMS_PATH, { data: body })
    }

    updateItemQuantity(lineId: string, body: UpdateItemQuantityBody): Promise<APIResponse> {
        return this.request.patch(CART_ITEMS_LINEID_PATH.replace('{lineId}', encodeURIComponent(lineId)), { data: body })
    }

    removeItem(lineId: string): Promise<APIResponse> {
        return this.request.delete(CART_ITEMS_LINEID_PATH.replace('{lineId}', encodeURIComponent(lineId)))
    }

    applyPromo(body: ApplyPromoBody): Promise<APIResponse> {
        return this.request.post(CART_PROMO_PATH, { data: body })
    }

    removePromo(): Promise<APIResponse> {
        return this.request.delete(CART_PROMO_PATH)
    }

    getGiftOptions(): Promise<APIResponse> {
        return this.request.get(CART_GIFT_OPTIONS_PATH)
    }

    setGiftOptions(body: SetGiftOptionsBody): Promise<APIResponse> {
        return this.request.put(CART_GIFT_OPTIONS_PATH, { data: body })
    }
}
