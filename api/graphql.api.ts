import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonResponses } from './generated/api-types'

const GRAPHQL_PATH = '/api/graphql'
const GRAPHQL_SCHEMA_GRAPHQL_PATH = '/api/graphql/schema.graphql'

type GraphqlResult = {
    data?: Record<string, unknown>
    errors?: {
        message: string
        locations?: { line: number; column: number }[]
        path?: (string | number)[]
        extensions: { code: string } & Record<string, unknown>
    }[]
    extensions: { requestId: string; cost?: number }
}

type ExecuteOperationOperation = `POST ${typeof GRAPHQL_PATH}`
// Request fields come from the ShopLab handler.
export type ExecuteOperationBody = { query?: string; variables?: Record<string, unknown>; operationName?: string; extensions?: Record<string, unknown> }
// Response verified against the ShopLab handler and its serializer.
export type ExecuteOperationResponses = Omit<JsonResponses<'v1', ExecuteOperationOperation>, 200 | 400> & { 200: GraphqlResult; 400: GraphqlResult }

type ExecuteQueryOperation = `GET ${typeof GRAPHQL_PATH}`
export type ExecuteQueryParams = { query?: string; variables?: string; operationName?: string; extensions?: string }
// Response verified against the ShopLab handler and its serializer.
export type ExecuteQueryResponses = Omit<JsonResponses<'v1', ExecuteQueryOperation>, 200 | 400 | 405> & { 200: GraphqlResult; 400: GraphqlResult; 405: GraphqlResult }

type GetSchemaOperation = `GET ${typeof GRAPHQL_SCHEMA_GRAPHQL_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetSchemaResponses = Omit<JsonResponses<'v1', GetSchemaOperation>, 200> & { 200: never }

export class GraphqlApi {
    constructor(private readonly request: APIRequestContext) {}

    executeOperation(body: ExecuteOperationBody): Promise<APIResponse> {
        return this.request.post(GRAPHQL_PATH, { data: body })
    }

    executeQuery(params?: ExecuteQueryParams): Promise<APIResponse> {
        return this.request.get(GRAPHQL_PATH, { params })
    }

    getSchema(): Promise<APIResponse> {
        return this.request.get(GRAPHQL_SCHEMA_GRAPHQL_PATH)
    }
}
