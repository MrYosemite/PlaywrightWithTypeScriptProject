import { APIRequestContext, APIResponse } from "@playwright/test";

export type AddCartItemRequest = {
    productId: number
    variantId?: string | null
    quantity?: number
}

export type AddCartItemResponse = {
    count: number
    items: AddCartItemResponseCartItem[]
}

export type AddCartItemResponseCartItem = {
    productId: number
    name: string
    quantity: number
}

export type CartItemsResponse = {
    items: CartItem[]
    count: number
    promo: string | undefined
    subtotal: number
    discount: number
    estimatedTotal: number
    freeShippingRemaining: number
    freeShipping: boolean
    currency: string
}

export type CartItem = {
    lineId: string
    productId: number
    variantId: string | undefined
    sku: string
    name: string
    variant: string
    unitPrice: number
    quantity: number
    lineTotal: number
    available: number
    unavailable: boolean
    imageUrl: string
}

export class CartApi {

    constructor(private readonly request: APIRequestContext) {}

    addItem(body: AddCartItemRequest): Promise<APIResponse> {
        return this.request.post('/api/cart/items', { data: body})
    }
    
    getItems(): Promise<APIResponse> {
        return this.request.get('/api/cart')
    }
}