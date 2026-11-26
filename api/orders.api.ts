import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses, QueryParams } from './generated/api-types'
import type { PublicV1 } from './generated/shoplab-api-types'

const ORDERS_PATH = '/api/orders'
const ORDERS_EXPORT_CSV_PATH = '/api/orders/export.csv'
const ORDERS_ID_PATH = '/api/orders/{id}'
const ORDERS_ID_PAY_PATH = '/api/orders/{id}/pay'
const ORDERS_ID_CANCEL_PATH = '/api/orders/{id}/cancel'
const ORDERS_ID_RETURNS_PATH = '/api/orders/{id}/returns'
const ORDERS_ID_EVENTS_PATH = '/api/orders/{id}/events'
const ORDERS_ID_INVOICE_PDF_PATH = '/api/orders/{id}/invoice.pdf'
const ORDERS_ID_PICKUP_COLLECTOR_PATH = '/api/orders/{id}/pickup/collector'
const RETURNS_ID_PHOTOS_PATH = '/api/returns/{id}/photos'
const RETURNS_ID_PHOTOS_PHOTOID_PATH = '/api/returns/{id}/photos/{photoId}'
const RETURNS_ID_PATH = '/api/returns/{id}'
const ORDERS_ID_DOCUMENTS_PATH = '/api/orders/{id}/documents'
const ORDERS_ID_PACKING_SLIP_TXT_PATH = '/api/orders/{id}/packing-slip.txt'
const V2_ORDERS_PATH = '/api/v2/orders'
const V2_ORDERS_ID_PATH = '/api/v2/orders/{id}'
const V2_ORDERS_ID_CANCEL_PATH = '/api/v2/orders/{id}/cancel'
const V2_ORDERS_ID_PAY_PATH = '/api/v2/orders/{id}/pay'

type ReturnPhoto = { id: number; name: string; size: number; type: string; sha256: string; url: string }

type ListOrdersOperation = `GET ${typeof ORDERS_PATH}`
export type ListOrdersParams = QueryParams<'v1', ListOrdersOperation>
export type ListOrdersResponses = JsonResponses<'v1', ListOrdersOperation>

type CreateOrderOperation = `POST ${typeof ORDERS_PATH}`
export type CreateOrderBody = JsonRequest<'v1', CreateOrderOperation>
export type CreateOrderResponses = JsonResponses<'v1', CreateOrderOperation>

type ExportOrdersOperation = `GET ${typeof ORDERS_EXPORT_CSV_PATH}`
export type ExportOrdersParams = QueryParams<'v1', ExportOrdersOperation>
export type ExportOrdersResponses = JsonResponses<'v1', ExportOrdersOperation>

type GetOrderOperation = `GET ${typeof ORDERS_ID_PATH}`
export type GetOrderResponses = JsonResponses<'v1', GetOrderOperation>

type PayOrderOperation = `POST ${typeof ORDERS_ID_PAY_PATH}`
export type PayOrderBody = JsonRequest<'v1', PayOrderOperation>
export type PayOrderResponses = JsonResponses<'v1', PayOrderOperation>

type CancelOrderOperation = `POST ${typeof ORDERS_ID_CANCEL_PATH}`
export type CancelOrderBody = JsonRequest<'v1', CancelOrderOperation>
export type CancelOrderResponses = JsonResponses<'v1', CancelOrderOperation>

type RequestReturnOperation = `POST ${typeof ORDERS_ID_RETURNS_PATH}`
export type RequestReturnBody = JsonRequest<'v1', RequestReturnOperation>
export type RequestReturnResponses = JsonResponses<'v1', RequestReturnOperation>

type ListOrderEventsOperation = `GET ${typeof ORDERS_ID_EVENTS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListOrderEventsResponses = Omit<JsonResponses<'v1', ListOrderEventsOperation>, 200> & { 200: never }

type GetInvoiceOperation = `GET ${typeof ORDERS_ID_INVOICE_PDF_PATH}`
export type GetInvoiceParams = { disposition?: "inline" | "attachment" }
export type GetInvoiceResponses = JsonResponses<'v1', GetInvoiceOperation>

type SetPickupCollectorOperation = `POST ${typeof ORDERS_ID_PICKUP_COLLECTOR_PATH}`
export type SetPickupCollectorBody = JsonRequest<'v1', SetPickupCollectorOperation>
export type SetPickupCollectorResponses = JsonResponses<'v1', SetPickupCollectorOperation>

type UploadReturnPhotosOperation = `POST ${typeof RETURNS_ID_PHOTOS_PATH}`
export type UploadReturnPhotosUpload = FormData
// Response verified against the ShopLab handler and its serializer.
export type UploadReturnPhotosResponses = Omit<JsonResponses<'v1', UploadReturnPhotosOperation>, 200> & { 201: ReturnPhoto[] }

type ListReturnPhotosOperation = `GET ${typeof RETURNS_ID_PHOTOS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListReturnPhotosResponses = Omit<JsonResponses<'v1', ListReturnPhotosOperation>, 200> & { 200: ReturnPhoto[] }

type GetReturnPhotoOperation = `GET ${typeof RETURNS_ID_PHOTOS_PHOTOID_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetReturnPhotoResponses = Omit<JsonResponses<'v1', GetReturnPhotoOperation>, 200> & { 200: never }

type DeleteReturnPhotoOperation = `DELETE ${typeof RETURNS_ID_PHOTOS_PHOTOID_PATH}`
export type DeleteReturnPhotoResponses = JsonResponses<'v1', DeleteReturnPhotoOperation>

type UpdateReturnOperation = `POST ${typeof RETURNS_ID_PATH}`
// Request fields come from the ShopLab handler.
export type UpdateReturnBody = { items: { lineId: string; quantity: number; reason: string }[]; refundMethod: "original" | "store-credit" | "gift-card"; comment?: string }
// Response verified against the ShopLab handler and its serializer.
export type UpdateReturnResponses = Omit<JsonResponses<'v1', UpdateReturnOperation>, 200> & { 201: { returnId: number; status: string; photos: number; refundMethod: UpdateReturnBody["refundMethod"]; order: PublicV1.Schemas["Order"] } }

type GetOrderDocumentsOperation = `GET ${typeof ORDERS_ID_DOCUMENTS_PATH}`
export type GetOrderDocumentsParams = { file: string }
// Response verified against the ShopLab handler and its serializer.
export type GetOrderDocumentsResponses = Omit<JsonResponses<'v1', GetOrderDocumentsOperation>, 200> & { 200: never }

type GetPackingSlipOperation = `GET ${typeof ORDERS_ID_PACKING_SLIP_TXT_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetPackingSlipResponses = Omit<JsonResponses<'v1', GetPackingSlipOperation>, 200> & { 200: never }

type ListOrdersV2Operation = `GET ${typeof V2_ORDERS_PATH}`
export type ListOrdersV2Params = QueryParams<'v2', ListOrdersV2Operation> & Omit<ListOrdersParams, 'limit' | 'offset'>
export type ListOrdersV2Responses = JsonResponses<'v2', ListOrdersV2Operation>

type CreateOrderV2Operation = `POST ${typeof V2_ORDERS_PATH}`
export type CreateOrderV2Body = JsonRequest<'v2', CreateOrderV2Operation>
export type CreateOrderV2Responses = JsonResponses<'v2', CreateOrderV2Operation>

type GetOrderV2Operation = `GET ${typeof V2_ORDERS_ID_PATH}`
export type GetOrderV2Responses = JsonResponses<'v2', GetOrderV2Operation>

type CancelOrderV2Operation = `POST ${typeof V2_ORDERS_ID_CANCEL_PATH}`
export type CancelOrderV2Body = JsonRequest<'v2', CancelOrderV2Operation>
export type CancelOrderV2Responses = JsonResponses<'v2', CancelOrderV2Operation>

type PayOrderV2Operation = `POST ${typeof V2_ORDERS_ID_PAY_PATH}`
export type PayOrderV2Body = JsonRequest<'v2', PayOrderV2Operation>
export type PayOrderV2Responses = JsonResponses<'v2', PayOrderV2Operation>

export class OrdersApi {
    constructor(private readonly request: APIRequestContext) {}

    listOrders(params?: ListOrdersParams): Promise<APIResponse> {
        return this.request.get(ORDERS_PATH, { params })
    }

    createOrder(body: CreateOrderBody, idempotencyKey?: string): Promise<APIResponse> {
        return this.request.post(ORDERS_PATH, { data: body, headers: idempotencyKey === undefined ? undefined : { 'Idempotency-Key': idempotencyKey } })
    }

    exportOrders(params?: ExportOrdersParams): Promise<APIResponse> {
        return this.request.get(ORDERS_EXPORT_CSV_PATH, { params })
    }

    getOrder(id: number | string): Promise<APIResponse> {
        return this.request.get(ORDERS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    payOrder(id: number | string, body: PayOrderBody, idempotencyKey?: string): Promise<APIResponse> {
        return this.request.post(ORDERS_ID_PAY_PATH.replace('{id}', encodeURIComponent(id)), { data: body, headers: idempotencyKey === undefined ? undefined : { 'Idempotency-Key': idempotencyKey } })
    }

    cancelOrder(id: number | string, body: CancelOrderBody): Promise<APIResponse> {
        return this.request.post(ORDERS_ID_CANCEL_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    requestReturn(id: number | string, body: RequestReturnBody): Promise<APIResponse> {
        return this.request.post(ORDERS_ID_RETURNS_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    listOrderEvents(id: number | string): Promise<APIResponse> {
        return this.request.get(ORDERS_ID_EVENTS_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getInvoice(id: number | string, params?: GetInvoiceParams): Promise<APIResponse> {
        return this.request.get(ORDERS_ID_INVOICE_PDF_PATH.replace('{id}', encodeURIComponent(id)), { params })
    }

    setPickupCollector(id: number | string, body: SetPickupCollectorBody): Promise<APIResponse> {
        return this.request.post(ORDERS_ID_PICKUP_COLLECTOR_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    uploadReturnPhotos(id: number | string, upload: UploadReturnPhotosUpload): Promise<APIResponse> {
        return this.request.post(RETURNS_ID_PHOTOS_PATH.replace('{id}', encodeURIComponent(id)), { multipart: upload })
    }

    listReturnPhotos(id: number | string): Promise<APIResponse> {
        return this.request.get(RETURNS_ID_PHOTOS_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getReturnPhoto(id: number | string, photoId: string): Promise<APIResponse> {
        return this.request.get(RETURNS_ID_PHOTOS_PHOTOID_PATH.replace('{id}', encodeURIComponent(id)).replace('{photoId}', encodeURIComponent(photoId)))
    }

    deleteReturnPhoto(id: number | string, photoId: string): Promise<APIResponse> {
        return this.request.delete(RETURNS_ID_PHOTOS_PHOTOID_PATH.replace('{id}', encodeURIComponent(id)).replace('{photoId}', encodeURIComponent(photoId)))
    }

    updateReturn(id: number | string, body: UpdateReturnBody): Promise<APIResponse> {
        return this.request.post(RETURNS_ID_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    getOrderDocuments(id: number | string, params: GetOrderDocumentsParams): Promise<APIResponse> {
        return this.request.get(ORDERS_ID_DOCUMENTS_PATH.replace('{id}', encodeURIComponent(id)), { params })
    }

    getPackingSlip(id: number | string): Promise<APIResponse> {
        return this.request.get(ORDERS_ID_PACKING_SLIP_TXT_PATH.replace('{id}', encodeURIComponent(id)))
    }

    listOrdersV2(params?: ListOrdersV2Params): Promise<APIResponse> {
        return this.request.get(V2_ORDERS_PATH, { params })
    }

    createOrderV2(body: CreateOrderV2Body, idempotencyKey: string): Promise<APIResponse> {
        return this.request.post(V2_ORDERS_PATH, { data: body, headers: { 'Idempotency-Key': idempotencyKey } })
    }

    getOrderV2(id: string): Promise<APIResponse> {
        return this.request.get(V2_ORDERS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    cancelOrderV2(id: string, body: CancelOrderV2Body): Promise<APIResponse> {
        return this.request.post(V2_ORDERS_ID_CANCEL_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    payOrderV2(id: string, body: PayOrderV2Body): Promise<APIResponse> {
        return this.request.post(V2_ORDERS_ID_PAY_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }
}
