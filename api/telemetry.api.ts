import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses } from './generated/api-types'

const EXPERIMENTS_PATH = '/api/experiments'
const EVENTS_PATH = '/api/events'
const CLIENT_ERRORS_PATH = '/api/client-errors'

type AnalyticsEventInput = { name: string; props?: Record<string, unknown> }

type ListExperimentsOperation = `GET ${typeof EXPERIMENTS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListExperimentsResponses = Omit<JsonResponses<'v1', ListExperimentsOperation>, 200> & { 200: { key: string; variant: string; bucket: number; pinned: boolean }[] }

type RecordEventOperation = `POST ${typeof EVENTS_PATH}`
// Request fields come from the ShopLab handler.
export type RecordEventBody = AnalyticsEventInput | { events: AnalyticsEventInput[] }
// Response verified against the ShopLab handler and its serializer.
export type RecordEventResponses = Omit<JsonResponses<'v1', RecordEventOperation>, 200> & { 202: { accepted: number; ids: number[] } }

type ReportClientErrorOperation = `POST ${typeof CLIENT_ERRORS_PATH}`
export type ReportClientErrorBody = JsonRequest<'v1', ReportClientErrorOperation>
export type ReportClientErrorResponses = JsonResponses<'v1', ReportClientErrorOperation>

export class TelemetryApi {
    constructor(private readonly request: APIRequestContext) {}

    listExperiments(): Promise<APIResponse> {
        return this.request.get(EXPERIMENTS_PATH)
    }

    recordEvent(body: RecordEventBody, encoding: "json" | "text" = "json"): Promise<APIResponse> {
        return this.request.post(EVENTS_PATH, { ...(encoding === 'text' ? { data: JSON.stringify(body), headers: { 'Content-Type': 'text/plain' } } : { data: body }) })
    }

    reportClientError(body: ReportClientErrorBody, encoding: "json" | "text" = "json"): Promise<APIResponse> {
        return this.request.post(CLIENT_ERRORS_PATH, { ...(encoding === 'text' ? { data: JSON.stringify(body), headers: { 'Content-Type': 'text/plain' } } : { data: body }) })
    }
}
