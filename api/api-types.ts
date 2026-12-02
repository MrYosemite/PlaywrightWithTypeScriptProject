import type { PublicV1, PublicV2, TestSupport } from './generated/shoplab-api-types'

type Operations = {
    v1: PublicV1.Operations
    v2: PublicV2.Operations
    test: TestSupport.Operations
}

type ApiVersion = keyof Operations
type Route<V extends ApiVersion> = keyof Operations[V]
type Operation<V extends ApiVersion, R extends Route<V>> = Operations[V][R]

type Responses<V extends ApiVersion, R extends Route<V>> =
    Operation<V, R> extends { responses: infer Map } ? Map : never

type JsonBody<Content> =
    unknown extends Content ? unknown
    : Content extends object
    ? Content[Extract<keyof Content, 'application/json' | `application/${string}+json`>]
    : never

export type JsonRequest<V extends ApiVersion, R extends Route<V>> =
    Operation<V, R> extends { requestBody?: infer Body } ? JsonBody<Body> : never

export type JsonResponse<V extends ApiVersion, R extends Route<V>, Status extends keyof Responses<V, R>>
    = JsonBody<Responses<V, R>[Status]>

export type JsonResponses<V extends ApiVersion, R extends Route<V>> = {
    [Status in keyof Responses<V, R>]: JsonBody<Responses<V, R>[Status]>
}

export type QueryParams<V extends ApiVersion, R extends Route<V>> =
    Operation<V, R> extends { queryParameters: infer Params } ? Params : never

export type FormRequest<V extends ApiVersion, R extends Route<V>> =
    Operation<V, R> extends { requestBody: { 'application/x-www-form-urlencoded': infer Form } }
        ? Form
        : never
