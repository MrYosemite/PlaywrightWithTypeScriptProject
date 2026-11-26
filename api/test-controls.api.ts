import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses } from './generated/api-types'

const TEST_LATENCY_PATH = '/test/latency'
const TEST_LATENCY_ID_PATH = '/test/latency/{id}'
const TEST_FAULTS_PATH = '/test/faults'
const TEST_FAULTS_ID_PATH = '/test/faults/{id}'
const TEST_CLOCK_PATH = '/test/clock'
const TEST_FLAGS_PATH = '/test/flags'
const TEST_FLAGS_CATALOGUE_PATH = '/test/flags/catalogue'
const TEST_FLAGS_NAME_PATH = '/test/flags/{name}'
const TEST_FLAGS_NAME_USERS_USERID_PATH = '/test/flags/{name}/users/{userId}'
const TEST_FLAGS_COOKIE_PATH = '/test/flags/cookie'
const TEST_OPENAPI_JSON_PATH = '/test/openapi.json'
const TEST_ECHO_PATH = '/test/echo'

export type FlagCatalogueEntry = {
    name: string
    default: boolean | number | string | string[]
    value: boolean | number | string | string[]
    description: string
}

type EchoResponse = {
    method: string
    path: string
    query: Record<string, string>
    headers: Record<string, string | string[] | undefined>
    cookies: Record<string, string>
    body: unknown
}

type ListLatencyRulesOperation = `GET ${typeof TEST_LATENCY_PATH}`
export type ListLatencyRulesResponses = JsonResponses<'test', ListLatencyRulesOperation>

type AddLatencyRuleOperation = `POST ${typeof TEST_LATENCY_PATH}`
export type AddLatencyRuleBody = JsonRequest<'test', AddLatencyRuleOperation>
export type AddLatencyRuleResponses = JsonResponses<'test', AddLatencyRuleOperation>

type ClearLatencyRulesOperation = `DELETE ${typeof TEST_LATENCY_PATH}`
export type ClearLatencyRulesResponses = JsonResponses<'test', ClearLatencyRulesOperation>

type DeleteLatencyRuleOperation = `DELETE ${typeof TEST_LATENCY_ID_PATH}`
export type DeleteLatencyRuleResponses = JsonResponses<'test', DeleteLatencyRuleOperation>

type ListFaultRulesOperation = `GET ${typeof TEST_FAULTS_PATH}`
export type ListFaultRulesResponses = JsonResponses<'test', ListFaultRulesOperation>

type AddFaultRuleOperation = `POST ${typeof TEST_FAULTS_PATH}`
export type AddFaultRuleBody = JsonRequest<'test', AddFaultRuleOperation>
export type AddFaultRuleResponses = JsonResponses<'test', AddFaultRuleOperation>

type ClearFaultRulesOperation = `DELETE ${typeof TEST_FAULTS_PATH}`
export type ClearFaultRulesResponses = JsonResponses<'test', ClearFaultRulesOperation>

type DeleteFaultRuleOperation = `DELETE ${typeof TEST_FAULTS_ID_PATH}`
export type DeleteFaultRuleResponses = JsonResponses<'test', DeleteFaultRuleOperation>

type GetClockOperation = `GET ${typeof TEST_CLOCK_PATH}`
export type GetClockResponses = JsonResponses<'test', GetClockOperation>

type SetClockOperation = `POST ${typeof TEST_CLOCK_PATH}`
export type SetClockBody = JsonRequest<'test', SetClockOperation>
export type SetClockResponses = JsonResponses<'test', SetClockOperation>

type ResetClockOperation = `DELETE ${typeof TEST_CLOCK_PATH}`
export type ResetClockResponses = JsonResponses<'test', ResetClockOperation>

type GetFlagsOperation = `GET ${typeof TEST_FLAGS_PATH}`
export type GetFlagsResponses = JsonResponses<'test', GetFlagsOperation>

type SetFlagsOperation = `PATCH ${typeof TEST_FLAGS_PATH}`
export type SetFlagsBody = JsonRequest<'test', SetFlagsOperation>
export type SetFlagsResponses = JsonResponses<'test', SetFlagsOperation>

type GetFlagCatalogueOperation = `GET ${typeof TEST_FLAGS_CATALOGUE_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetFlagCatalogueResponses = Omit<JsonResponses<'test', GetFlagCatalogueOperation>, 200> & { 200: FlagCatalogueEntry[] }

type SetFlagOperation = `PUT ${typeof TEST_FLAGS_NAME_PATH}`
export type SetFlagBody = JsonRequest<'test', SetFlagOperation>
export type SetFlagResponses = JsonResponses<'test', SetFlagOperation>

type SetUserFlagOperation = `PUT ${typeof TEST_FLAGS_NAME_USERS_USERID_PATH}`
// Request fields come from the ShopLab handler.
export type SetUserFlagBody = { value: boolean | string | number | null }
// Response verified against the ShopLab handler and its serializer.
export type SetUserFlagResponses = Omit<JsonResponses<'test', SetUserFlagOperation>, 200> & { 200: { userId: number; flags: Record<string, unknown> } }

type DeleteUserFlagOperation = `DELETE ${typeof TEST_FLAGS_NAME_USERS_USERID_PATH}`
export type DeleteUserFlagResponses = JsonResponses<'test', DeleteUserFlagOperation>

type SetFlagCookieOperation = `POST ${typeof TEST_FLAGS_COOKIE_PATH}`
// Request fields come from the ShopLab handler.
export type SetFlagCookieBody = { flags?: Record<string, boolean | string | number | null> }
// Response verified against the ShopLab handler and its serializer.
export type SetFlagCookieResponses = Omit<JsonResponses<'test', SetFlagCookieOperation>, 200> & { 200: { name: "sl_flags"; value: string; path: "/"; flags: Record<string, unknown>; header: string } }

type GetOpenApiOperation = `GET ${typeof TEST_OPENAPI_JSON_PATH}`
export type GetOpenApiResponses = JsonResponses<'test', GetOpenApiOperation>

type EchoGetOperation = `GET ${typeof TEST_ECHO_PATH}`
export type EchoGetParams = Record<string, string | number | boolean>
// Response verified against the ShopLab handler and its serializer.
export type EchoGetResponses = Omit<JsonResponses<'test', EchoGetOperation>, 200> & { 200: EchoResponse }

type EchoPostOperation = `POST ${typeof TEST_ECHO_PATH}`
export type EchoPostParams = Record<string, string | number | boolean>
export type EchoPostBody = JsonRequest<'test', EchoPostOperation>
// Response verified against the ShopLab handler and its serializer.
export type EchoPostResponses = Omit<JsonResponses<'test', EchoPostOperation>, 200> & { 200: EchoResponse }

type EchoPutOperation = `PUT ${typeof TEST_ECHO_PATH}`
export type EchoPutParams = Record<string, string | number | boolean>
export type EchoPutBody = JsonRequest<'test', EchoPutOperation>
// Response verified against the ShopLab handler and its serializer.
export type EchoPutResponses = Omit<JsonResponses<'test', EchoPutOperation>, 200> & { 200: EchoResponse }

type EchoPatchOperation = `PATCH ${typeof TEST_ECHO_PATH}`
export type EchoPatchParams = Record<string, string | number | boolean>
export type EchoPatchBody = JsonRequest<'test', EchoPatchOperation>
// Response verified against the ShopLab handler and its serializer.
export type EchoPatchResponses = Omit<JsonResponses<'test', EchoPatchOperation>, 200> & { 200: EchoResponse }

type EchoDeleteOperation = `DELETE ${typeof TEST_ECHO_PATH}`
export type EchoDeleteParams = Record<string, string | number | boolean>
// Response verified against the ShopLab handler and its serializer.
export type EchoDeleteResponses = Omit<JsonResponses<'test', EchoDeleteOperation>, 200> & { 200: EchoResponse }

export class TestControlsApi {
    constructor(private readonly request: APIRequestContext) {}

    listLatencyRules(): Promise<APIResponse> {
        return this.request.get(TEST_LATENCY_PATH)
    }

    addLatencyRule(body: AddLatencyRuleBody): Promise<APIResponse> {
        return this.request.post(TEST_LATENCY_PATH, { data: body })
    }

    clearLatencyRules(): Promise<APIResponse> {
        return this.request.delete(TEST_LATENCY_PATH)
    }

    deleteLatencyRule(id: string): Promise<APIResponse> {
        return this.request.delete(TEST_LATENCY_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    listFaultRules(): Promise<APIResponse> {
        return this.request.get(TEST_FAULTS_PATH)
    }

    addFaultRule(body: AddFaultRuleBody): Promise<APIResponse> {
        return this.request.post(TEST_FAULTS_PATH, { data: body })
    }

    clearFaultRules(): Promise<APIResponse> {
        return this.request.delete(TEST_FAULTS_PATH)
    }

    deleteFaultRule(id: string): Promise<APIResponse> {
        return this.request.delete(TEST_FAULTS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getClock(): Promise<APIResponse> {
        return this.request.get(TEST_CLOCK_PATH)
    }

    setClock(body: SetClockBody): Promise<APIResponse> {
        return this.request.post(TEST_CLOCK_PATH, { data: body })
    }

    resetClock(): Promise<APIResponse> {
        return this.request.delete(TEST_CLOCK_PATH)
    }

    getFlags(): Promise<APIResponse> {
        return this.request.get(TEST_FLAGS_PATH)
    }

    setFlags(body: SetFlagsBody): Promise<APIResponse> {
        return this.request.patch(TEST_FLAGS_PATH, { data: body })
    }

    getFlagCatalogue(): Promise<APIResponse> {
        return this.request.get(TEST_FLAGS_CATALOGUE_PATH)
    }

    setFlag(name: string, body: SetFlagBody): Promise<APIResponse> {
        return this.request.put(TEST_FLAGS_NAME_PATH.replace('{name}', encodeURIComponent(name)), { data: body })
    }

    setUserFlag(name: string, userId: string, body: SetUserFlagBody): Promise<APIResponse> {
        return this.request.put(TEST_FLAGS_NAME_USERS_USERID_PATH.replace('{name}', encodeURIComponent(name)).replace('{userId}', encodeURIComponent(userId)), { data: body })
    }

    deleteUserFlag(name: string, userId: string): Promise<APIResponse> {
        return this.request.delete(TEST_FLAGS_NAME_USERS_USERID_PATH.replace('{name}', encodeURIComponent(name)).replace('{userId}', encodeURIComponent(userId)))
    }

    setFlagCookie(body: SetFlagCookieBody): Promise<APIResponse> {
        return this.request.post(TEST_FLAGS_COOKIE_PATH, { data: body })
    }

    getOpenApi(): Promise<APIResponse> {
        return this.request.get(TEST_OPENAPI_JSON_PATH)
    }

    echoGet(params?: EchoGetParams): Promise<APIResponse> {
        return this.request.get(TEST_ECHO_PATH, { params })
    }

    echoPost(params?: EchoPostParams, options: Pick<NonNullable<Parameters<APIRequestContext['post']>[1]>, 'data' | 'form' | 'headers'> = {}): Promise<APIResponse> {
        return this.request.post(TEST_ECHO_PATH, { params, ...options })
    }

    echoPut(params?: EchoPutParams, options: Pick<NonNullable<Parameters<APIRequestContext['post']>[1]>, 'data' | 'form' | 'headers'> = {}): Promise<APIResponse> {
        return this.request.put(TEST_ECHO_PATH, { params, ...options })
    }

    echoPatch(params?: EchoPatchParams, options: Pick<NonNullable<Parameters<APIRequestContext['post']>[1]>, 'data' | 'form' | 'headers'> = {}): Promise<APIResponse> {
        return this.request.patch(TEST_ECHO_PATH, { params, ...options })
    }

    echoDelete(params?: EchoDeleteParams): Promise<APIResponse> {
        return this.request.delete(TEST_ECHO_PATH, { params })
    }
}
