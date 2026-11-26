import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses, QueryParams } from './generated/api-types'

const ADMIN_ORDERS_PATH = '/api/admin/orders'
const ADMIN_ORDERS_ID_PATH = '/api/admin/orders/{id}'
const ADMIN_ORDERS_ID_TRANSITION_PATH = '/api/admin/orders/{id}/transition'
const ADMIN_ORDERS_ID_NOTES_PATH = '/api/admin/orders/{id}/notes'
const ADMIN_ORDERS_ID_REFUNDS_PATH = '/api/admin/orders/{id}/refunds'
const ADMIN_PICKUPS_ID_HANDOVER_PATH = '/api/admin/pickups/{id}/handover'
const ADMIN_ORDERS_STREAM_PATH = '/api/admin/orders/stream'
const ADMIN_FULFILMENT_PATH = '/api/admin/fulfilment'
const ADMIN_FULFILMENT_ID_MOVE_PATH = '/api/admin/fulfilment/{id}/move'

type FulfilmentCard = {
    id: number
    customer: string
    status: 'PAID' | 'PACKED' | 'SHIPPED'
    total: number
    createdAt: string
    column: 'to-pick' | 'packing' | 'shipped'
    items: number
    tracking: string | null
}

type Refund = {
    id: string
    orderId: number
    paymentId: number
    amount: number
    currency: string
    items: { lineId: string; quantity: number }[] | null
    reason: string
    status: string
    createdAt: string
    succeededAt: string | null
    createdBy: number | null
}

type ListOrdersOperation = `GET ${typeof ADMIN_ORDERS_PATH}`
export type ListOrdersParams = QueryParams<'v1', ListOrdersOperation>
export type ListOrdersResponses = JsonResponses<'v1', ListOrdersOperation>

type GetOrderOperation = `GET ${typeof ADMIN_ORDERS_ID_PATH}`
export type GetOrderResponses = JsonResponses<'v1', GetOrderOperation>

type TransitionOrderOperation = `POST ${typeof ADMIN_ORDERS_ID_TRANSITION_PATH}`
export type TransitionOrderBody = JsonRequest<'v1', TransitionOrderOperation>
export type TransitionOrderResponses = JsonResponses<'v1', TransitionOrderOperation>

type AddOrderNoteOperation = `POST ${typeof ADMIN_ORDERS_ID_NOTES_PATH}`
export type AddOrderNoteBody = JsonRequest<'v1', AddOrderNoteOperation>
export type AddOrderNoteResponses = JsonResponses<'v1', AddOrderNoteOperation>

type ListRefundsOperation = `GET ${typeof ADMIN_ORDERS_ID_REFUNDS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListRefundsResponses = Omit<JsonResponses<'v1', ListRefundsOperation>, 200> & { 200: { refundable: number; items: Refund[] } }

type CreateRefundOperation = `POST ${typeof ADMIN_ORDERS_ID_REFUNDS_PATH}`
// Request fields come from the ShopLab handler.
export type CreateRefundBody = ({ amount: number } | { items: { lineId: string; quantity: number }[] }) & { reason?: string }
// Response verified against the ShopLab handler and its serializer.
export type CreateRefundResponses = Omit<JsonResponses<'v1', CreateRefundOperation>, 200> & { 201: Refund }

type HandOverPickupOperation = `POST ${typeof ADMIN_PICKUPS_ID_HANDOVER_PATH}`
export type HandOverPickupBody = JsonRequest<'v1', HandOverPickupOperation>
export type HandOverPickupResponses = JsonResponses<'v1', HandOverPickupOperation>

type StreamOrdersOperation = `GET ${typeof ADMIN_ORDERS_STREAM_PATH}`
export type StreamOrdersParams = { once?: 0 | 1 }
// Response verified against the ShopLab handler and its serializer.
export type StreamOrdersResponses = Omit<JsonResponses<'v1', StreamOrdersOperation>, 200> & { 200: never }

type ListFulfilmentOperation = `GET ${typeof ADMIN_FULFILMENT_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListFulfilmentResponses = Omit<JsonResponses<'v1', ListFulfilmentOperation>, 200> & { 200: Record<FulfilmentCard["column"], FulfilmentCard[]> }

type MoveFulfilmentOperation = `POST ${typeof ADMIN_FULFILMENT_ID_MOVE_PATH}`
// Request fields come from the ShopLab handler.
export type MoveFulfilmentBody = { column: "to-pick" | "packing" | "shipped"; tracking?: string; position?: number }
// Response verified against the ShopLab handler and its serializer.
export type MoveFulfilmentResponses = Omit<JsonResponses<'v1', MoveFulfilmentOperation>, 200> & { 200: { id: number; status: "PAID" | "PACKED" | "SHIPPED"; column: MoveFulfilmentBody["column"]; tracking: string | null } }

export class AdminOrdersApi {
    constructor(private readonly request: APIRequestContext) {}

    listOrders(params?: ListOrdersParams): Promise<APIResponse> {
        return this.request.get(ADMIN_ORDERS_PATH, { params })
    }

    getOrder(id: number | string): Promise<APIResponse> {
        return this.request.get(ADMIN_ORDERS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    transitionOrder(id: number | string, body: TransitionOrderBody): Promise<APIResponse> {
        return this.request.post(ADMIN_ORDERS_ID_TRANSITION_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    addOrderNote(id: number | string, body: AddOrderNoteBody): Promise<APIResponse> {
        return this.request.post(ADMIN_ORDERS_ID_NOTES_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    listRefunds(id: number | string): Promise<APIResponse> {
        return this.request.get(ADMIN_ORDERS_ID_REFUNDS_PATH.replace('{id}', encodeURIComponent(id)))
    }

    createRefund(id: number | string, body: CreateRefundBody): Promise<APIResponse> {
        return this.request.post(ADMIN_ORDERS_ID_REFUNDS_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    handOverPickup(id: number | string, body: HandOverPickupBody): Promise<APIResponse> {
        return this.request.post(ADMIN_PICKUPS_ID_HANDOVER_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    streamOrders(params?: StreamOrdersParams): Promise<APIResponse> {
        return this.request.get(ADMIN_ORDERS_STREAM_PATH, { params })
    }

    listFulfilment(): Promise<APIResponse> {
        return this.request.get(ADMIN_FULFILMENT_PATH)
    }

    moveFulfilment(id: number | string, body: MoveFulfilmentBody): Promise<APIResponse> {
        return this.request.post(ADMIN_FULFILMENT_ID_MOVE_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }
}
