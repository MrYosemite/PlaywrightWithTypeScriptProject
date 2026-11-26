import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonResponses } from './generated/api-types'

const FAQ_PATH = '/api/faq'
const VERSIONS_PATH = '/api/versions'
const V1_OPENAPI_JSON_PATH = '/api/v1/openapi.json'
const V1_OPENAPI_YAML_PATH = '/api/v1/openapi.yaml'
const V2_OPENAPI_JSON_PATH = '/api/v2/openapi.json'
const V2_OPENAPI_YAML_PATH = '/api/v2/openapi.yaml'
const OPENAPI_YAML_PATH = '/api/openapi.yaml'
const SCHEMAS_PATH = '/api/schemas'
const SCHEMAS_VERSION_FILE_PATH = '/api/schemas/{version}/{file}'
const JOBS_ID_PATH = '/api/jobs/{id}'
const I18N_FILE_PATH = '/api/i18n/{file}'
const I18N_PATH = '/api/i18n'
const OPENAPI_JSON_PATH = '/api/openapi.json'
const HEALTH_PATH = '/health'

type GetFaqOperation = `GET ${typeof FAQ_PATH}`
export type GetFaqResponses = JsonResponses<'v1', GetFaqOperation>

type GetVersionsOperation = `GET ${typeof VERSIONS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetVersionsResponses = Omit<JsonResponses<'v1', GetVersionsOperation>, 200> & { 200: { version: "v1" | "v2"; status: "deprecated" | "current"; sunset: string | null; basePath: string; document: string; mediaType?: string }[] }

type GetOpenApiV1JsonOperation = `GET ${typeof V1_OPENAPI_JSON_PATH}`
export type GetOpenApiV1JsonResponses = JsonResponses<'v1', GetOpenApiV1JsonOperation>

type GetOpenApiV1YamlOperation = `GET ${typeof V1_OPENAPI_YAML_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetOpenApiV1YamlResponses = Omit<JsonResponses<'v1', GetOpenApiV1YamlOperation>, 200> & { 200: never }

type GetOpenApiV2JsonOperation = `GET ${typeof V2_OPENAPI_JSON_PATH}`
export type GetOpenApiV2JsonResponses = JsonResponses<'v1', GetOpenApiV2JsonOperation>

type GetOpenApiV2YamlOperation = `GET ${typeof V2_OPENAPI_YAML_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetOpenApiV2YamlResponses = Omit<JsonResponses<'v1', GetOpenApiV2YamlOperation>, 200> & { 200: never }

type GetOpenApiYamlOperation = `GET ${typeof OPENAPI_YAML_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetOpenApiYamlResponses = Omit<JsonResponses<'v1', GetOpenApiYamlOperation>, 200> & { 200: never }

type ListSchemasOperation = `GET ${typeof SCHEMAS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListSchemasResponses = Omit<JsonResponses<'v1', ListSchemasOperation>, 200> & { 200: { version: "v1" | "v2"; name: string; url: string }[] }

type GetSchemaOperation = `GET ${typeof SCHEMAS_VERSION_FILE_PATH}`
export type GetSchemaResponses = JsonResponses<'v1', GetSchemaOperation>

type GetJobOperation = `GET ${typeof JOBS_ID_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetJobResponses = Omit<JsonResponses<'v1', GetJobOperation>, 200> & { 200: { id: string; kind: string; status: string; progress: number; result: unknown; error: unknown; createdAt: string; finishedAt: string | null; links: { self: string; download?: string } } }

type GetLocaleOperation = `GET ${typeof I18N_FILE_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetLocaleResponses = Omit<JsonResponses<'v1', GetLocaleOperation>, 200> & { 200: Record<string, string> }

type ListLocalesOperation = `GET ${typeof I18N_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListLocalesResponses = Omit<JsonResponses<'v1', ListLocalesOperation>, 200> & { 200: { locale: string; url: string; missing: number }[] }

type GetOpenApiJsonOperation = `GET ${typeof OPENAPI_JSON_PATH}`
export type GetOpenApiJsonResponses = JsonResponses<'v1', GetOpenApiJsonOperation>

type GetHealthOperation = `GET ${typeof HEALTH_PATH}`
export type GetHealthResponses = JsonResponses<'v1', GetHealthOperation>

export class PlatformApi {
    constructor(private readonly request: APIRequestContext) {}

    getFaq(): Promise<APIResponse> {
        return this.request.get(FAQ_PATH)
    }

    getVersions(): Promise<APIResponse> {
        return this.request.get(VERSIONS_PATH)
    }

    getOpenApiV1Json(): Promise<APIResponse> {
        return this.request.get(V1_OPENAPI_JSON_PATH)
    }

    getOpenApiV1Yaml(): Promise<APIResponse> {
        return this.request.get(V1_OPENAPI_YAML_PATH)
    }

    getOpenApiV2Json(): Promise<APIResponse> {
        return this.request.get(V2_OPENAPI_JSON_PATH)
    }

    getOpenApiV2Yaml(): Promise<APIResponse> {
        return this.request.get(V2_OPENAPI_YAML_PATH)
    }

    getOpenApiYaml(): Promise<APIResponse> {
        return this.request.get(OPENAPI_YAML_PATH)
    }

    listSchemas(): Promise<APIResponse> {
        return this.request.get(SCHEMAS_PATH)
    }

    getSchema(version: string, file: string): Promise<APIResponse> {
        return this.request.get(SCHEMAS_VERSION_FILE_PATH.replace('{version}', encodeURIComponent(version)).replace('{file}', encodeURIComponent(file)))
    }

    getJob(id: number | string): Promise<APIResponse> {
        return this.request.get(JOBS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getLocale(file: string): Promise<APIResponse> {
        return this.request.get(I18N_FILE_PATH.replace('{file}', encodeURIComponent(file)))
    }

    listLocales(): Promise<APIResponse> {
        return this.request.get(I18N_PATH)
    }

    getOpenApiJson(): Promise<APIResponse> {
        return this.request.get(OPENAPI_JSON_PATH)
    }

    getHealth(): Promise<APIResponse> {
        return this.request.get(HEALTH_PATH)
    }
}
