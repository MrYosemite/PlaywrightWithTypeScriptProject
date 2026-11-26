import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses, QueryParams } from './generated/api-types'

const SHIPPING_METHODS_PATH = '/api/shipping-methods'
const CHECKOUT_PATH = '/api/checkout'
const CHECKOUT_ADDRESS_PATH = '/api/checkout/address'
const CHECKOUT_SHIPPING_METHOD_PATH = '/api/checkout/shipping-method'
const PAYMENT_TOKENS_PATH = '/api/payment-tokens'
const CHECKOUT_PLACE_ORDER_PATH = '/api/checkout/place-order'
const PAYMENT_INTENTS_ID_CHALLENGE_PATH = '/api/payment-intents/{id}/challenge'
const PAYMENT_INTENTS_ID_CANCEL_PATH = '/api/payment-intents/{id}/cancel'
const CHECKOUT_COMPLETE_PATH = '/api/checkout/complete'
const PAYMENTS_WEBHOOK_PATH = '/api/payments/webhook'
const CHECKOUT_PICKUP_PATH = '/api/checkout/pickup'
const CHECKOUT_DELIVERY_SLOTS_PATH = '/api/checkout/delivery-slots'
const CHECKOUT_DELIVERY_PATH = '/api/checkout/delivery'
const PAYMENTS_AUTHORISE_PATH = '/api/payments/authorise'
const PAYMENTS_CURRENT_PATH = '/api/payments/current'

type AuthorisedPayment = {
    status: "authorised"
    method: "card" | "pay_later"
    brand: string | null
    last4: string | null
    intentId: string | null
    amount: number
}
export type SettledPayment = {
    paymentId: number
    orderId: number | null
    paymentStatus: string
    orderStatus: string | null
}

type GetShippingMethodsOperation = `GET ${typeof SHIPPING_METHODS_PATH}`
export type GetShippingMethodsParams = QueryParams<'v1', GetShippingMethodsOperation>
export type GetShippingMethodsResponses = JsonResponses<'v1', GetShippingMethodsOperation>

type GetCheckoutOperation = `GET ${typeof CHECKOUT_PATH}`
export type GetCheckoutResponses = JsonResponses<'v1', GetCheckoutOperation>

type SetAddressOperation = `PUT ${typeof CHECKOUT_ADDRESS_PATH}`
export type SetAddressBody = JsonRequest<'v1', SetAddressOperation>
export type SetAddressResponses = JsonResponses<'v1', SetAddressOperation>

type SetShippingMethodOperation = `PUT ${typeof CHECKOUT_SHIPPING_METHOD_PATH}`
export type SetShippingMethodBody = JsonRequest<'v1', SetShippingMethodOperation>
export type SetShippingMethodResponses = JsonResponses<'v1', SetShippingMethodOperation>

type CreatePaymentTokenOperation = `POST ${typeof PAYMENT_TOKENS_PATH}`
export type CreatePaymentTokenBody = JsonRequest<'v1', CreatePaymentTokenOperation>
export type CreatePaymentTokenResponses = JsonResponses<'v1', CreatePaymentTokenOperation>

type PlaceOrderOperation = `POST ${typeof CHECKOUT_PLACE_ORDER_PATH}`
export type PlaceOrderBody = JsonRequest<'v1', PlaceOrderOperation>
export type PlaceOrderResponses = JsonResponses<'v1', PlaceOrderOperation>

type SubmitPaymentChallengeOperation = `POST ${typeof PAYMENT_INTENTS_ID_CHALLENGE_PATH}`
export type SubmitPaymentChallengeBody = JsonRequest<'v1', SubmitPaymentChallengeOperation>
export type SubmitPaymentChallengeResponses = JsonResponses<'v1', SubmitPaymentChallengeOperation>

type CancelPaymentIntentOperation = `POST ${typeof PAYMENT_INTENTS_ID_CANCEL_PATH}`
export type CancelPaymentIntentResponses = JsonResponses<'v1', CancelPaymentIntentOperation>

type CompleteCheckoutOperation = `POST ${typeof CHECKOUT_COMPLETE_PATH}`
export type CompleteCheckoutBody = JsonRequest<'v1', CompleteCheckoutOperation>
export type CompleteCheckoutResponses = JsonResponses<'v1', CompleteCheckoutOperation>

type ReceivePaymentWebhookOperation = `POST ${typeof PAYMENTS_WEBHOOK_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ReceivePaymentWebhookResponses = Omit<JsonResponses<'v1', ReceivePaymentWebhookOperation>, 200> & { 200: { received: true; eventId: string } & (SettledPayment | { refundId: string; status: string }) }

type SetPickupOperation = `PUT ${typeof CHECKOUT_PICKUP_PATH}`
export type SetPickupBody = JsonRequest<'v1', SetPickupOperation>
export type SetPickupResponses = JsonResponses<'v1', SetPickupOperation>

type ListDeliverySlotsOperation = `GET ${typeof CHECKOUT_DELIVERY_SLOTS_PATH}`
export type ListDeliverySlotsParams = { date?: string }
// Response verified against the ShopLab handler and its serializer.
export type ListDeliverySlotsResponses = Omit<JsonResponses<'v1', ListDeliverySlotsOperation>, 200> & { 200: { date: string; min: string; max: string; cutoff: string; slots: { slot: string; label: string; available: boolean }[] } }

type SetDeliveryOperation = `PUT ${typeof CHECKOUT_DELIVERY_PATH}`
export type SetDeliveryBody = JsonRequest<'v1', SetDeliveryOperation>
export type SetDeliveryResponses = JsonResponses<'v1', SetDeliveryOperation>

type AuthorisePaymentOperation = `POST ${typeof PAYMENTS_AUTHORISE_PATH}`
// Request fields come from the ShopLab handler.
export type AuthorisePaymentBody = { paymentMethod: "pay_later" } | { savedCardId: string; cvc: string } | { paymentToken: string }
// Response verified against the ShopLab handler and its serializer.
export type AuthorisePaymentResponses = Omit<JsonResponses<'v1', AuthorisePaymentOperation>, 200> & { 200: AuthorisedPayment; 202: { status: "requires_action"; intentId: string; challengeUrl: string } }

type GetCurrentPaymentOperation = `GET ${typeof PAYMENTS_CURRENT_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetCurrentPaymentResponses = Omit<JsonResponses<'v1', GetCurrentPaymentOperation>, 200> & { 200: AuthorisedPayment }

export class CheckoutApi {
    constructor(private readonly request: APIRequestContext) {}

    getShippingMethods(params: GetShippingMethodsParams): Promise<APIResponse> {
        return this.request.get(SHIPPING_METHODS_PATH, { params })
    }

    getCheckout(): Promise<APIResponse> {
        return this.request.get(CHECKOUT_PATH)
    }

    setAddress(body: SetAddressBody): Promise<APIResponse> {
        return this.request.put(CHECKOUT_ADDRESS_PATH, { data: body })
    }

    setShippingMethod(body: SetShippingMethodBody): Promise<APIResponse> {
        return this.request.put(CHECKOUT_SHIPPING_METHOD_PATH, { data: body })
    }

    createPaymentToken(body: CreatePaymentTokenBody, idempotencyKey?: string): Promise<APIResponse> {
        return this.request.post(PAYMENT_TOKENS_PATH, { data: body, headers: idempotencyKey === undefined ? undefined : { 'Idempotency-Key': idempotencyKey } })
    }

    placeOrder(body: PlaceOrderBody, idempotencyKey?: string): Promise<APIResponse> {
        return this.request.post(CHECKOUT_PLACE_ORDER_PATH, { data: body, headers: idempotencyKey === undefined ? undefined : { 'Idempotency-Key': idempotencyKey } })
    }

    submitPaymentChallenge(id: string, body: SubmitPaymentChallengeBody): Promise<APIResponse> {
        return this.request.post(PAYMENT_INTENTS_ID_CHALLENGE_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    cancelPaymentIntent(id: string): Promise<APIResponse> {
        return this.request.post(PAYMENT_INTENTS_ID_CANCEL_PATH.replace('{id}', encodeURIComponent(id)))
    }

    completeCheckout(body: CompleteCheckoutBody, idempotencyKey?: string): Promise<APIResponse> {
        return this.request.post(CHECKOUT_COMPLETE_PATH, { data: body, headers: idempotencyKey === undefined ? undefined : { 'Idempotency-Key': idempotencyKey } })
    }

    receivePaymentWebhook(rawBody: string, signature: string): Promise<APIResponse> {
        return this.request.post(PAYMENTS_WEBHOOK_PATH, { data: rawBody, headers: { 'Content-Type': 'application/json', 'ShopLab-Signature': signature } })
    }

    setPickup(body: SetPickupBody): Promise<APIResponse> {
        return this.request.put(CHECKOUT_PICKUP_PATH, { data: body })
    }

    listDeliverySlots(params?: ListDeliverySlotsParams): Promise<APIResponse> {
        return this.request.get(CHECKOUT_DELIVERY_SLOTS_PATH, { params })
    }

    setDelivery(body: SetDeliveryBody): Promise<APIResponse> {
        return this.request.put(CHECKOUT_DELIVERY_PATH, { data: body })
    }

    authorisePayment(body: AuthorisePaymentBody): Promise<APIResponse> {
        return this.request.post(PAYMENTS_AUTHORISE_PATH, { data: body })
    }

    getCurrentPayment(): Promise<APIResponse> {
        return this.request.get(PAYMENTS_CURRENT_PATH)
    }
}
