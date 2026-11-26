import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonResponses } from './generated/api-types'
import type { UploadFile } from './upload-file'

const ADMIN_WEBHOOKS_PATH = '/api/admin/webhooks'
const ADMIN_WEBHOOKS_ID_PATH = '/api/admin/webhooks/{id}'
const ADMIN_WEBHOOKS_ID_DELIVERIES_PATH = '/api/admin/webhooks/{id}/deliveries'
const ADMIN_WEBHOOKS_ID_DELIVERIES_DELIVERYID_REDELIVER_PATH = '/api/admin/webhooks/{id}/deliveries/{deliveryId}/redeliver'
const ADMIN_WEBHOOKS_ID_ROTATE_SECRET_PATH = '/api/admin/webhooks/{id}/rotate-secret'
const ADMIN_WEBHOOKS_ID_TEST_PATH = '/api/admin/webhooks/{id}/test'
const ADMIN_API_KEYS_PATH = '/api/admin/api-keys'
const ADMIN_API_KEYS_ID_PATH = '/api/admin/api-keys/{id}'
const ADMIN_IMPORTS_PATH = '/api/admin/imports'
const ADMIN_IMPORTS_SAMPLES_NAME_PATH = '/api/admin/imports/samples/{name}'
const ADMIN_IMPORTS_ID_PATH = '/api/admin/imports/{id}'
const ADMIN_IMPORTS_ID_ERRORS_CSV_PATH = '/api/admin/imports/{id}/errors.csv'

type Webhook = {
    id: string
    url: string
    events: string[]
    enabled: boolean
    description: string
    secretLast4: string
    consecutiveFailures: number
    createdAt: string
    updatedAt: string
    disabledReason: string | null
}
type ApiKey = {
    id: string
    name: string
    scopes: string[]
    last4: string
    createdAt: string
    expiresAt: string | null
    lastUsedAt: string | null
    revokedAt: string | null
    createdBy: number | null
    status: "active" | "expired" | "revoked"
}
type CsvImport = {
    id: string
    kind: "inventory" | "products"
    mode: "create" | "update" | "upsert"
    dryRun: boolean
    status: string
    progress: number
    fileName: string
    createdAt: string
    finishedAt: string | null
    summary: { rows: number; created: number; updated: number; skipped: number; errors: number }
    warnings: string[]
    errors: { row: number; column: string | null; value: string; code: string; message: string }[]
    links: { self: string; errorReport: string }
}
type WebhookDelivery = {
    id: string
    webhookId: string
    eventId: string
    eventType: string
    attempt: number
    status: string
    responseStatus: number | null
    durationMs: number | null
    error: string | null
    createdAt: string
    nextAttemptAt: string | null
    duplicate: boolean
}


type ListWebhooksOperation = `GET ${typeof ADMIN_WEBHOOKS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListWebhooksResponses = Omit<JsonResponses<'v1', ListWebhooksOperation>, 200> & { 200: Webhook[] }

type CreateWebhookOperation = `POST ${typeof ADMIN_WEBHOOKS_PATH}`
// Request fields come from the ShopLab handler.
export type CreateWebhookBody = { url: string; events: string[]; enabled?: boolean; description?: string }
// Response verified against the ShopLab handler and its serializer.
export type CreateWebhookResponses = Omit<JsonResponses<'v1', CreateWebhookOperation>, 200> & { 201: Webhook & { secret: string } }

type GetWebhookOperation = `GET ${typeof ADMIN_WEBHOOKS_ID_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetWebhookResponses = Omit<JsonResponses<'v1', GetWebhookOperation>, 200> & { 200: Webhook }

type UpdateWebhookOperation = `PATCH ${typeof ADMIN_WEBHOOKS_ID_PATH}`
// Request fields come from the ShopLab handler.
export type UpdateWebhookBody = Partial<CreateWebhookBody>
// Response verified against the ShopLab handler and its serializer.
export type UpdateWebhookResponses = Omit<JsonResponses<'v1', UpdateWebhookOperation>, 200> & { 200: Webhook }

type DeleteWebhookOperation = `DELETE ${typeof ADMIN_WEBHOOKS_ID_PATH}`
export type DeleteWebhookResponses = JsonResponses<'v1', DeleteWebhookOperation>

type ListWebhookDeliveriesOperation = `GET ${typeof ADMIN_WEBHOOKS_ID_DELIVERIES_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListWebhookDeliveriesResponses = Omit<JsonResponses<'v1', ListWebhookDeliveriesOperation>, 200> & { 200: WebhookDelivery[] }

type RedeliverWebhookOperation = `POST ${typeof ADMIN_WEBHOOKS_ID_DELIVERIES_DELIVERYID_REDELIVER_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type RedeliverWebhookResponses = Omit<JsonResponses<'v1', RedeliverWebhookOperation>, 200> & { 202: WebhookDelivery }

type RotateWebhookSecretOperation = `POST ${typeof ADMIN_WEBHOOKS_ID_ROTATE_SECRET_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type RotateWebhookSecretResponses = Omit<JsonResponses<'v1', RotateWebhookSecretOperation>, 200> & { 200: Webhook & { secret: string } }

type SendTestWebhookOperation = `POST ${typeof ADMIN_WEBHOOKS_ID_TEST_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type SendTestWebhookResponses = Omit<JsonResponses<'v1', SendTestWebhookOperation>, 200> & { 202: WebhookDelivery }

type ListApiKeysOperation = `GET ${typeof ADMIN_API_KEYS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListApiKeysResponses = Omit<JsonResponses<'v1', ListApiKeysOperation>, 200> & { 200: ApiKey[] }

type CreateApiKeyOperation = `POST ${typeof ADMIN_API_KEYS_PATH}`
// Request fields come from the ShopLab handler.
export type CreateApiKeyBody = { name: string; scopes: string[]; expiresAt?: string | null }
// Response verified against the ShopLab handler and its serializer.
export type CreateApiKeyResponses = Omit<JsonResponses<'v1', CreateApiKeyOperation>, 200> & { 201: ApiKey & { key: string; clientId: string } }

type RevokeApiKeyOperation = `DELETE ${typeof ADMIN_API_KEYS_ID_PATH}`
export type RevokeApiKeyResponses = JsonResponses<'v1', RevokeApiKeyOperation>

type StartImportOperation = `POST ${typeof ADMIN_IMPORTS_PATH}`
export type StartImportUpload = { file: UploadFile; mode?: string; dryRun?: boolean; kind?: "inventory" | "products"; delimiter?: "," | ";" }
// Response verified against the ShopLab handler and its serializer.
export type StartImportResponses = Omit<JsonResponses<'v1', StartImportOperation>, 200> & { 202: CsvImport }

type GetSampleImportOperation = `GET ${typeof ADMIN_IMPORTS_SAMPLES_NAME_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetSampleImportResponses = Omit<JsonResponses<'v1', GetSampleImportOperation>, 200> & { 200: never }

type GetImportOperation = `GET ${typeof ADMIN_IMPORTS_ID_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetImportResponses = Omit<JsonResponses<'v1', GetImportOperation>, 200> & { 200: CsvImport }

type CancelImportOperation = `DELETE ${typeof ADMIN_IMPORTS_ID_PATH}`
export type CancelImportResponses = JsonResponses<'v1', CancelImportOperation>

type GetImportErrorsOperation = `GET ${typeof ADMIN_IMPORTS_ID_ERRORS_CSV_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetImportErrorsResponses = Omit<JsonResponses<'v1', GetImportErrorsOperation>, 200> & { 200: never }

export class AdminIntegrationsApi {
    constructor(private readonly request: APIRequestContext) {}

    listWebhooks(): Promise<APIResponse> {
        return this.request.get(ADMIN_WEBHOOKS_PATH)
    }

    createWebhook(body: CreateWebhookBody): Promise<APIResponse> {
        return this.request.post(ADMIN_WEBHOOKS_PATH, { data: body })
    }

    getWebhook(id: string): Promise<APIResponse> {
        return this.request.get(ADMIN_WEBHOOKS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    updateWebhook(id: string, body: UpdateWebhookBody): Promise<APIResponse> {
        return this.request.patch(ADMIN_WEBHOOKS_ID_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    deleteWebhook(id: string): Promise<APIResponse> {
        return this.request.delete(ADMIN_WEBHOOKS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    listWebhookDeliveries(id: string): Promise<APIResponse> {
        return this.request.get(ADMIN_WEBHOOKS_ID_DELIVERIES_PATH.replace('{id}', encodeURIComponent(id)))
    }

    redeliverWebhook(id: string, deliveryId: string): Promise<APIResponse> {
        return this.request.post(ADMIN_WEBHOOKS_ID_DELIVERIES_DELIVERYID_REDELIVER_PATH.replace('{id}', encodeURIComponent(id)).replace('{deliveryId}', encodeURIComponent(deliveryId)))
    }

    rotateWebhookSecret(id: string): Promise<APIResponse> {
        return this.request.post(ADMIN_WEBHOOKS_ID_ROTATE_SECRET_PATH.replace('{id}', encodeURIComponent(id)))
    }

    sendTestWebhook(id: string): Promise<APIResponse> {
        return this.request.post(ADMIN_WEBHOOKS_ID_TEST_PATH.replace('{id}', encodeURIComponent(id)))
    }

    listApiKeys(): Promise<APIResponse> {
        return this.request.get(ADMIN_API_KEYS_PATH)
    }

    createApiKey(body: CreateApiKeyBody): Promise<APIResponse> {
        return this.request.post(ADMIN_API_KEYS_PATH, { data: body })
    }

    revokeApiKey(id: string): Promise<APIResponse> {
        return this.request.delete(ADMIN_API_KEYS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    startImport(upload: StartImportUpload): Promise<APIResponse> {
        return this.request.post(ADMIN_IMPORTS_PATH, { multipart: upload })
    }

    getSampleImport(name: string): Promise<APIResponse> {
        return this.request.get(ADMIN_IMPORTS_SAMPLES_NAME_PATH.replace('{name}', encodeURIComponent(name)))
    }

    getImport(id: string): Promise<APIResponse> {
        return this.request.get(ADMIN_IMPORTS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    cancelImport(id: string): Promise<APIResponse> {
        return this.request.delete(ADMIN_IMPORTS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getImportErrors(id: string): Promise<APIResponse> {
        return this.request.get(ADMIN_IMPORTS_ID_ERRORS_CSV_PATH.replace('{id}', encodeURIComponent(id)))
    }
}
