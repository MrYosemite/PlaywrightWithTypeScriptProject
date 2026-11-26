import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonResponses } from './generated/api-types'
import type { SettledPayment } from './checkout.api'

const TEST_WEBHOOK_SINK_NAME_PATH = '/test/webhook-sink/{name}'
const TEST_WEBHOOK_SINK_NAME_BEHAVIOUR_PATH = '/test/webhook-sink/{name}/behaviour'
const TEST_PAYMENTS_PROVIDER_PATH = '/test/payments/provider'
const TEST_PAYMENTS_ID_SETTLE_PATH = '/test/payments/{id}/settle'
const TEST_PROVIDER_STATES_PATH = '/test/provider-states'

type ReceiveWebhookOperation = `POST ${typeof TEST_WEBHOOK_SINK_NAME_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ReceiveWebhookResponses = Omit<JsonResponses<'test', ReceiveWebhookOperation>, 200> & { 200: { received: true; simulated?: number } }

type ListWebhookRequestsOperation = `GET ${typeof TEST_WEBHOOK_SINK_NAME_PATH}`
export type ListWebhookRequestsParams = { type?: string }
// Response verified against the ShopLab handler and its serializer.
export type ListWebhookRequestsResponses = Omit<JsonResponses<'test', ListWebhookRequestsOperation>, 200> & { 200: { id: number; receivedAt: string; method: string; headers: Record<string, string | string[] | undefined>; body: string; json: unknown }[] }

type ClearWebhookRequestsOperation = `DELETE ${typeof TEST_WEBHOOK_SINK_NAME_PATH}`
export type ClearWebhookRequestsResponses = JsonResponses<'test', ClearWebhookRequestsOperation>

type SetWebhookBehaviourOperation = `PUT ${typeof TEST_WEBHOOK_SINK_NAME_BEHAVIOUR_PATH}`
// Request fields come from the ShopLab handler.
export type SetWebhookBehaviourBody = { status?: number; times?: number | null; delayMs?: number }
// Response verified against the ShopLab handler and its serializer.
export type SetWebhookBehaviourResponses = Omit<JsonResponses<'test', SetWebhookBehaviourOperation>, 200> & { 200: { name: string; behaviour: { status: number; times: number | null; delayMs: number } } }

type GetPaymentProviderOperation = `GET ${typeof TEST_PAYMENTS_PROVIDER_PATH}`
export type GetPaymentProviderResponses = JsonResponses<'test', GetPaymentProviderOperation>

type SettlePaymentOperation = `POST ${typeof TEST_PAYMENTS_ID_SETTLE_PATH}`
// Request fields come from the ShopLab handler.
export type SettlePaymentBody = { outcome?: "succeeded" | "failed" }
// Response verified against the ShopLab handler and its serializer.
export type SettlePaymentResponses = Omit<JsonResponses<'test', SettlePaymentOperation>, 200> & { 200: SettledPayment }

type ListProviderStatesOperation = `GET ${typeof TEST_PROVIDER_STATES_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListProviderStatesResponses = Omit<JsonResponses<'test', ListProviderStatesOperation>, 200> & { 200: { state: string; description: string; params: Record<string, unknown> }[] }

type ApplyProviderStateOperation = `POST ${typeof TEST_PROVIDER_STATES_PATH}`
// Request fields come from the ShopLab handler.
export type ApplyProviderStateBody = { state: string; params?: Record<string, unknown>; consumer?: string }
// Response verified against the ShopLab handler and its serializer.
export type ApplyProviderStateResponses = Omit<JsonResponses<'test', ApplyProviderStateOperation>, 200> & { 200: { consumer: string | null; state: string; params: Record<string, unknown> } }

export class TestIntegrationsApi {
    constructor(private readonly request: APIRequestContext) {}

    receiveWebhook(name: string, rawBody: string, headers?: Record<string, string>): Promise<APIResponse> {
        return this.request.post(TEST_WEBHOOK_SINK_NAME_PATH.replace('{name}', encodeURIComponent(name)), { data: rawBody, headers })
    }

    listWebhookRequests(name: string, params?: ListWebhookRequestsParams): Promise<APIResponse> {
        return this.request.get(TEST_WEBHOOK_SINK_NAME_PATH.replace('{name}', encodeURIComponent(name)), { params })
    }

    clearWebhookRequests(name: string): Promise<APIResponse> {
        return this.request.delete(TEST_WEBHOOK_SINK_NAME_PATH.replace('{name}', encodeURIComponent(name)))
    }

    setWebhookBehaviour(name: string, body: SetWebhookBehaviourBody): Promise<APIResponse> {
        return this.request.put(TEST_WEBHOOK_SINK_NAME_BEHAVIOUR_PATH.replace('{name}', encodeURIComponent(name)), { data: body })
    }

    getPaymentProvider(): Promise<APIResponse> {
        return this.request.get(TEST_PAYMENTS_PROVIDER_PATH)
    }

    settlePayment(id: number | string, body?: SettlePaymentBody): Promise<APIResponse> {
        return this.request.post(TEST_PAYMENTS_ID_SETTLE_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    listProviderStates(): Promise<APIResponse> {
        return this.request.get(TEST_PROVIDER_STATES_PATH)
    }

    applyProviderState(body: ApplyProviderStateBody): Promise<APIResponse> {
        return this.request.post(TEST_PROVIDER_STATES_PATH, { data: body })
    }
}
