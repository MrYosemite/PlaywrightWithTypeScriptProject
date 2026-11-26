import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses, QueryParams } from './generated/api-types'

const ADMIN_SUPPORT_TICKETS_PATH = '/api/admin/support/tickets'
const ADMIN_SUPPORT_TICKETS_NUMBER_PATH = '/api/admin/support/tickets/{number}'
const ADMIN_SUPPORT_TICKETS_NUMBER_REPLY_PATH = '/api/admin/support/tickets/{number}/reply'
const ADMIN_CHAT_CONVERSATIONS_PATH = '/api/admin/chat/conversations'
const ADMIN_CHAT_CONVERSATIONS_ID_PATH = '/api/admin/chat/conversations/{id}'
const ADMIN_CHAT_CONVERSATIONS_ID_MESSAGES_PATH = '/api/admin/chat/conversations/{id}/messages'
const ADMIN_TEMPLATES_KEY_PATH = '/api/admin/templates/{key}'
const ADMIN_TEMPLATES_KEY_SEND_PATH = '/api/admin/templates/{key}/send'

type ListTicketsOperation = `GET ${typeof ADMIN_SUPPORT_TICKETS_PATH}`
export type ListTicketsParams = QueryParams<'v1', ListTicketsOperation>
export type ListTicketsResponses = JsonResponses<'v1', ListTicketsOperation>

type GetTicketOperation = `GET ${typeof ADMIN_SUPPORT_TICKETS_NUMBER_PATH}`
export type GetTicketResponses = JsonResponses<'v1', GetTicketOperation>

type UpdateTicketOperation = `PATCH ${typeof ADMIN_SUPPORT_TICKETS_NUMBER_PATH}`
export type UpdateTicketBody = JsonRequest<'v1', UpdateTicketOperation>
export type UpdateTicketResponses = JsonResponses<'v1', UpdateTicketOperation>

type ReplyToTicketOperation = `POST ${typeof ADMIN_SUPPORT_TICKETS_NUMBER_REPLY_PATH}`
export type ReplyToTicketBody = JsonRequest<'v1', ReplyToTicketOperation>
export type ReplyToTicketResponses = JsonResponses<'v1', ReplyToTicketOperation>

type ListConversationsOperation = `GET ${typeof ADMIN_CHAT_CONVERSATIONS_PATH}`
export type ListConversationsParams = QueryParams<'v1', ListConversationsOperation>
export type ListConversationsResponses = JsonResponses<'v1', ListConversationsOperation>

type GetConversationOperation = `GET ${typeof ADMIN_CHAT_CONVERSATIONS_ID_PATH}`
export type GetConversationResponses = JsonResponses<'v1', GetConversationOperation>

type SendChatMessageOperation = `POST ${typeof ADMIN_CHAT_CONVERSATIONS_ID_MESSAGES_PATH}`
export type SendChatMessageBody = JsonRequest<'v1', SendChatMessageOperation>
export type SendChatMessageResponses = JsonResponses<'v1', SendChatMessageOperation>

type UpdateTemplateOperation = `PUT ${typeof ADMIN_TEMPLATES_KEY_PATH}`
// Request fields come from the ShopLab handler.
export type UpdateTemplateBody = { subject: string; html: string }
// Response verified against the ShopLab handler and its serializer.
export type UpdateTemplateResponses = Omit<JsonResponses<'v1', UpdateTemplateOperation>, 200> & { 200: { key: string; subject: string; updatedAt: string; updatedBy: string } }

type SendTemplateOperation = `POST ${typeof ADMIN_TEMPLATES_KEY_SEND_PATH}`
// Request fields come from the ShopLab handler.
export type SendTemplateBody = UpdateTemplateBody
// Response verified against the ShopLab handler and its serializer.
export type SendTemplateResponses = Omit<JsonResponses<'v1', SendTemplateOperation>, 200> & { 202: { to: string; messageId: number } }

export class AdminSupportApi {
    constructor(private readonly request: APIRequestContext) {}

    listTickets(params?: ListTicketsParams): Promise<APIResponse> {
        return this.request.get(ADMIN_SUPPORT_TICKETS_PATH, { params })
    }

    getTicket(number: string): Promise<APIResponse> {
        return this.request.get(ADMIN_SUPPORT_TICKETS_NUMBER_PATH.replace('{number}', encodeURIComponent(number)))
    }

    updateTicket(number: string, body: UpdateTicketBody): Promise<APIResponse> {
        return this.request.patch(ADMIN_SUPPORT_TICKETS_NUMBER_PATH.replace('{number}', encodeURIComponent(number)), { data: body })
    }

    replyToTicket(number: string, body: ReplyToTicketBody): Promise<APIResponse> {
        return this.request.post(ADMIN_SUPPORT_TICKETS_NUMBER_REPLY_PATH.replace('{number}', encodeURIComponent(number)), { data: body })
    }

    listConversations(params?: ListConversationsParams): Promise<APIResponse> {
        return this.request.get(ADMIN_CHAT_CONVERSATIONS_PATH, { params })
    }

    getConversation(id: number | string): Promise<APIResponse> {
        return this.request.get(ADMIN_CHAT_CONVERSATIONS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    sendChatMessage(id: number | string, body: SendChatMessageBody): Promise<APIResponse> {
        return this.request.post(ADMIN_CHAT_CONVERSATIONS_ID_MESSAGES_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    updateTemplate(key: string, body: UpdateTemplateBody): Promise<APIResponse> {
        return this.request.put(ADMIN_TEMPLATES_KEY_PATH.replace('{key}', encodeURIComponent(key)), { data: body })
    }

    sendTemplate(key: string, body: SendTemplateBody): Promise<APIResponse> {
        return this.request.post(ADMIN_TEMPLATES_KEY_SEND_PATH.replace('{key}', encodeURIComponent(key)), { data: body })
    }
}
