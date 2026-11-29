import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses, QueryParams } from './generated/api-types'

const CHAT_MESSAGES_PATH = '/api/chat/messages'
const CHAT_STREAM_PATH = '/api/chat/stream'

type ListMessagesOperation = `GET ${typeof CHAT_MESSAGES_PATH}`
export type ListMessagesParams = QueryParams<'v1', ListMessagesOperation>
export type ListMessagesResponses = JsonResponses<'v1', ListMessagesOperation>

type SendMessageOperation = `POST ${typeof CHAT_MESSAGES_PATH}`
export type SendMessageBody = JsonRequest<'v1', SendMessageOperation>
export type SendMessageResponses = JsonResponses<'v1', SendMessageOperation>

type StreamMessagesOperation = `GET ${typeof CHAT_STREAM_PATH}`
export type StreamMessagesParams = { lastEventId?: number }
export type StreamMessagesResponses = JsonResponses<'v1', StreamMessagesOperation>

export class ChatApi {
    constructor(private readonly request: APIRequestContext) {}

    listMessages(params?: ListMessagesParams): Promise<APIResponse> {
        return this.request.get(CHAT_MESSAGES_PATH, { params })
    }

    sendMessage(body: SendMessageBody): Promise<APIResponse> {
        return this.request.post(CHAT_MESSAGES_PATH, { data: body })
    }

    streamMessages(params?: StreamMessagesParams): Promise<APIResponse> {
        return this.request.get(CHAT_STREAM_PATH, { params })
    }
}
