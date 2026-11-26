import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonResponses } from './generated/api-types'

const NEWSLETTER_CONFIRM_PATH = '/api/newsletter/confirm'
const NEWSLETTER_UNSUBSCRIBE_PATH = '/api/newsletter/unsubscribe'

type ConfirmSubscriptionOperation = `GET ${typeof NEWSLETTER_CONFIRM_PATH}`
export type ConfirmSubscriptionParams = { token: string }
// Response verified against the ShopLab handler and its serializer.
export type ConfirmSubscriptionResponses = Omit<JsonResponses<'v1', ConfirmSubscriptionOperation>, 200> & { 200: { subscribed: true; email: string } }

type UnsubscribeOperation = `POST ${typeof NEWSLETTER_UNSUBSCRIBE_PATH}`
export type UnsubscribeParams = { token: string }
export type UnsubscribeBody = { token: string }
// Response verified against the ShopLab handler and its serializer.
export type UnsubscribeResponses = Omit<JsonResponses<'v1', UnsubscribeOperation>, 200> & { 200: { unsubscribed: true } }

export class NewsletterApi {
    constructor(private readonly request: APIRequestContext) {}

    confirmSubscription(params: ConfirmSubscriptionParams): Promise<APIResponse> {
        return this.request.get(NEWSLETTER_CONFIRM_PATH, { params })
    }

    unsubscribe(token: string, encoding: 'query' | 'json' | 'form' = 'query'): Promise<APIResponse> {
        const input: UnsubscribeBody = { token }
        switch (encoding) {
            case 'query':
                return this.request.post(NEWSLETTER_UNSUBSCRIBE_PATH, { params: input })
            case 'form':
                return this.request.post(NEWSLETTER_UNSUBSCRIBE_PATH, { form: input })
            case 'json':
                return this.request.post(NEWSLETTER_UNSUBSCRIBE_PATH, { data: input })
        }
    }
}
