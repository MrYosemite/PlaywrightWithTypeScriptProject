import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses, QueryParams } from './generated/api-types'

const SUPPORT_TICKETS_PATH = '/api/support/tickets'
const SUPPORT_TICKETS_NUMBER_PATH = '/api/support/tickets/{number}'
const SUPPORT_TICKETS_NUMBER_MESSAGES_PATH = '/api/support/tickets/{number}/messages'
const SUPPORT_ARTICLES_SLUG_FEEDBACK_PATH = '/api/support/articles/{slug}/feedback'
const SUPPORT_HUMAN_CHECK_PATH = '/api/support/human-check'

type CreateTicketOperation = `POST ${typeof SUPPORT_TICKETS_PATH}`
export type CreateTicketBody = JsonRequest<'v1', CreateTicketOperation>
export type CreateTicketUpload = FormData
export type CreateTicketResponses = JsonResponses<'v1', CreateTicketOperation>

type ListTicketsOperation = `GET ${typeof SUPPORT_TICKETS_PATH}`
export type ListTicketsParams = QueryParams<'v1', ListTicketsOperation>
export type ListTicketsResponses = JsonResponses<'v1', ListTicketsOperation>

type GetTicketOperation = `GET ${typeof SUPPORT_TICKETS_NUMBER_PATH}`
export type GetTicketResponses = JsonResponses<'v1', GetTicketOperation>

type SendTicketMessageOperation = `POST ${typeof SUPPORT_TICKETS_NUMBER_MESSAGES_PATH}`
export type SendTicketMessageBody = JsonRequest<'v1', SendTicketMessageOperation>
export type SendTicketMessageResponses = JsonResponses<'v1', SendTicketMessageOperation>

type SendArticleFeedbackOperation = `POST ${typeof SUPPORT_ARTICLES_SLUG_FEEDBACK_PATH}`
export type SendArticleFeedbackBody = JsonRequest<'v1', SendArticleFeedbackOperation>
export type SendArticleFeedbackResponses = JsonResponses<'v1', SendArticleFeedbackOperation>

type GetHumanCheckOperation = `GET ${typeof SUPPORT_HUMAN_CHECK_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetHumanCheckResponses = Omit<JsonResponses<'v1', GetHumanCheckOperation>, 200> & { 200: { level: string; bypassed: boolean; tiles: { index: number; label: string }[] | null } }

type SubmitHumanCheckOperation = `POST ${typeof SUPPORT_HUMAN_CHECK_PATH}`
// Request fields come from the ShopLab handler.
export type SubmitHumanCheckBody = { kind: "checkbox"; checked: boolean; durationMs: number } | { kind: "tiles"; selected: number[] } | { kind: "slider"; position: number }
// Response verified against the ShopLab handler and its serializer.
export type SubmitHumanCheckResponses = Omit<JsonResponses<'v1', SubmitHumanCheckOperation>, 200> & { 201: { token: string; kind: SubmitHumanCheckBody["kind"]; bypassed: boolean } }

export class SupportApi {
    constructor(private readonly request: APIRequestContext) {}

    createTicket(body: CreateTicketBody | CreateTicketUpload): Promise<APIResponse> {
        return this.request.post(SUPPORT_TICKETS_PATH, { ...(body instanceof FormData ? { multipart: body } : { data: body }) })
    }

    listTickets(params?: ListTicketsParams): Promise<APIResponse> {
        return this.request.get(SUPPORT_TICKETS_PATH, { params })
    }

    getTicket(number: string): Promise<APIResponse> {
        return this.request.get(SUPPORT_TICKETS_NUMBER_PATH.replace('{number}', encodeURIComponent(number)))
    }

    sendTicketMessage(number: string, body: SendTicketMessageBody): Promise<APIResponse> {
        return this.request.post(SUPPORT_TICKETS_NUMBER_MESSAGES_PATH.replace('{number}', encodeURIComponent(number)), { data: body })
    }

    sendArticleFeedback(slug: string, body: SendArticleFeedbackBody): Promise<APIResponse> {
        return this.request.post(SUPPORT_ARTICLES_SLUG_FEEDBACK_PATH.replace('{slug}', encodeURIComponent(slug)), { data: body })
    }

    getHumanCheck(): Promise<APIResponse> {
        return this.request.get(SUPPORT_HUMAN_CHECK_PATH)
    }

    submitHumanCheck(body: SubmitHumanCheckBody): Promise<APIResponse> {
        return this.request.post(SUPPORT_HUMAN_CHECK_PATH, { data: body })
    }
}
