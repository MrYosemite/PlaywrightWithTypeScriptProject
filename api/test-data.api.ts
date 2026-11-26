import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonResponses } from './generated/api-types'

const TEST_DATA_EXPORT_NDJSON_PATH = '/test/data/export.ndjson'
const TEST_DATA_EXPORT_SQLITE_PATH = '/test/data/export.sqlite'
const TEST_DATA_PATH = '/test/data'
const TEST_DATA_COLLECTION_PATH = '/test/data/{collection}'

type ExportNdjsonOperation = `GET ${typeof TEST_DATA_EXPORT_NDJSON_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ExportNdjsonResponses = Omit<JsonResponses<'test', ExportNdjsonOperation>, 200> & { 200: never }

type ExportSqliteOperation = `GET ${typeof TEST_DATA_EXPORT_SQLITE_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ExportSqliteResponses = Omit<JsonResponses<'test', ExportSqliteOperation>, 200> & { 200: never }

type ListCollectionsOperation = `GET ${typeof TEST_DATA_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListCollectionsResponses = Omit<JsonResponses<'test', ListCollectionsOperation>, 200> & { 200: { name: string; count: number; url: string }[] }

type GetCollectionOperation = `GET ${typeof TEST_DATA_COLLECTION_PATH}`
export type GetCollectionParams = { filter?: readonly string[]; fields?: string }
// Response verified against the ShopLab handler and its serializer.
export type GetCollectionResponses = Omit<JsonResponses<'test', GetCollectionOperation>, 200> & { 200: { collection: string; count: number; items: Record<string, unknown>[] } }

export class TestDataApi {
    constructor(private readonly request: APIRequestContext) {}

    exportNdjson(): Promise<APIResponse> {
        return this.request.get(TEST_DATA_EXPORT_NDJSON_PATH)
    }

    exportSqlite(): Promise<APIResponse> {
        return this.request.get(TEST_DATA_EXPORT_SQLITE_PATH)
    }

    listCollections(): Promise<APIResponse> {
        return this.request.get(TEST_DATA_PATH)
    }

    getCollection(collection: string, params?: GetCollectionParams, format: "json" | "csv" = "json"): Promise<APIResponse> {
        const query = new URLSearchParams()
        for (const filter of params?.filter ?? []) query.append("filter", filter)
        if (params?.fields !== undefined) query.set("fields", params.fields)
        return this.request.get(TEST_DATA_COLLECTION_PATH.replace('{collection}', encodeURIComponent(collection)), { params: query, headers: { Accept: format === "csv" ? "text/csv" : "application/json" } })
    }
}
