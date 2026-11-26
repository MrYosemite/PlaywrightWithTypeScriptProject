import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonResponses } from './generated/api-types'

const TEST_LOGS_PATH = '/test/logs'
const TEST_LOGS_STREAM_PATH = '/test/logs/stream'
const TEST_CLIENT_ERRORS_PATH = '/test/client-errors'
const TEST_EVENTS_PATH = '/test/events'
const TEST_EXPERIMENTS_PATH = '/test/experiments'
const TEST_EXPERIMENTS_KEY_PATH = '/test/experiments/{key}'
const TEST_PERF_RESET_COUNTERS_PATH = '/test/perf/reset-counters'

type ClientError = {
    id: number
    message: string
    stack: string | null
    url: string | null
    requestId: string | null
    kind: 'error' | 'unhandledrejection' | 'console.error'
    userAgent: string
    at: string
}
type AnalyticsEvent = {
    id: number
    name: string
    props: Record<string, unknown>
    anonId: string
    userId: number | null
    ts: string
    requestId: string
}
export type Experiment = { key: string; variants: string[]; split: number[]; enabled: boolean; description: string }

type ListLogsOperation = `GET ${typeof TEST_LOGS_PATH}`
export type ListLogsParams = Omit<StreamLogsParams, "ms">
// Response verified against the ShopLab handler and its serializer.
export type ListLogsResponses = Omit<JsonResponses<'test', ListLogsOperation>, 200> & { 200: ({ time: string; level: string; msg: string } & Record<string, unknown>)[] }

type StreamLogsOperation = `GET ${typeof TEST_LOGS_STREAM_PATH}`
export type StreamLogsParams = { requestId?: string; traceId?: string; level?: "debug" | "info" | "warn" | "error"; path?: string; since?: string; limit?: number; ms?: number }
// Response verified against the ShopLab handler and its serializer.
export type StreamLogsResponses = Omit<JsonResponses<'test', StreamLogsOperation>, 200> & { 200: never }

type ListClientErrorsOperation = `GET ${typeof TEST_CLIENT_ERRORS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListClientErrorsResponses = Omit<JsonResponses<'test', ListClientErrorsOperation>, 200> & { 200: ClientError[] }

type ClearClientErrorsOperation = `DELETE ${typeof TEST_CLIENT_ERRORS_PATH}`
export type ClearClientErrorsResponses = JsonResponses<'test', ClearClientErrorsOperation>

type ListEventsOperation = `GET ${typeof TEST_EVENTS_PATH}`
export type ListEventsParams = { name?: string; anonId?: string; userId?: number }
// Response verified against the ShopLab handler and its serializer.
export type ListEventsResponses = Omit<JsonResponses<'test', ListEventsOperation>, 200> & { 200: AnalyticsEvent[] }

type ClearEventsOperation = `DELETE ${typeof TEST_EVENTS_PATH}`
export type ClearEventsResponses = JsonResponses<'test', ClearEventsOperation>

type ListExperimentsOperation = `GET ${typeof TEST_EXPERIMENTS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListExperimentsResponses = Omit<JsonResponses<'test', ListExperimentsOperation>, 200> & { 200: Experiment[] }

type SetExperimentOperation = `PUT ${typeof TEST_EXPERIMENTS_KEY_PATH}`
// Request fields come from the ShopLab handler.
export type SetExperimentBody = { split?: number[]; enabled?: boolean }
// Response verified against the ShopLab handler and its serializer.
export type SetExperimentResponses = Omit<JsonResponses<'test', SetExperimentOperation>, 200> & { 200: Experiment }

type GetResetCountersOperation = `GET ${typeof TEST_PERF_RESET_COUNTERS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetResetCountersResponses = Omit<JsonResponses<'test', GetResetCountersOperation>, 200> & { 200: { reset: true; at: string } }

type ResetCountersOperation = `POST ${typeof TEST_PERF_RESET_COUNTERS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ResetCountersResponses = Omit<JsonResponses<'test', ResetCountersOperation>, 200> & { 200: { reset: true; at: string } }

export class TestObservabilityApi {
    constructor(private readonly request: APIRequestContext) {}

    listLogs(params?: ListLogsParams): Promise<APIResponse> {
        return this.request.get(TEST_LOGS_PATH, { params })
    }

    streamLogs(params?: StreamLogsParams): Promise<APIResponse> {
        return this.request.get(TEST_LOGS_STREAM_PATH, { params })
    }

    listClientErrors(): Promise<APIResponse> {
        return this.request.get(TEST_CLIENT_ERRORS_PATH)
    }

    clearClientErrors(): Promise<APIResponse> {
        return this.request.delete(TEST_CLIENT_ERRORS_PATH)
    }

    listEvents(params?: ListEventsParams): Promise<APIResponse> {
        return this.request.get(TEST_EVENTS_PATH, { params })
    }

    clearEvents(): Promise<APIResponse> {
        return this.request.delete(TEST_EVENTS_PATH)
    }

    listExperiments(): Promise<APIResponse> {
        return this.request.get(TEST_EXPERIMENTS_PATH)
    }

    setExperiment(key: string, body: SetExperimentBody): Promise<APIResponse> {
        return this.request.put(TEST_EXPERIMENTS_KEY_PATH.replace('{key}', encodeURIComponent(key)), { data: body })
    }

    getResetCounters(): Promise<APIResponse> {
        return this.request.get(TEST_PERF_RESET_COUNTERS_PATH)
    }

    resetCounters(): Promise<APIResponse> {
        return this.request.post(TEST_PERF_RESET_COUNTERS_PATH)
    }
}
