import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonResponses, QueryParams } from './generated/api-types'

const TEST_EMAILS_PATH = '/test/emails'
const TEST_EMAILS_LATEST_PATH = '/test/emails/latest'
const TEST_EMAILS_ID_PATH = '/test/emails/{id}'
const TEST_EMAILS_ID_HTML_PATH = '/test/emails/{id}/html'
const TEST_MAILBOX_PATH = '/test/mailbox'
const TEST_MAILBOX_LATEST_PATH = '/test/mailbox/latest'
const TEST_MAILBOX_ID_PATH = '/test/mailbox/{id}'
const TEST_MAILBOX_ID_HTML_PATH = '/test/mailbox/{id}/html'
const TEST_SMS_PATH = '/test/sms'
const TEST_SMS_LATEST_PATH = '/test/sms/latest'

type SmsMessage = { id: number; to: string; text: string; type: string; createdAt: string }

type ListEmailsOperation = `GET ${typeof TEST_EMAILS_PATH}`
export type ListEmailsParams = QueryParams<'test', ListEmailsOperation>
export type ListEmailsResponses = JsonResponses<'test', ListEmailsOperation>

type ClearEmailsOperation = `DELETE ${typeof TEST_EMAILS_PATH}`
export type ClearEmailsResponses = JsonResponses<'test', ClearEmailsOperation>

type GetLatestEmailOperation = `GET ${typeof TEST_EMAILS_LATEST_PATH}`
export type GetLatestEmailParams = QueryParams<'test', GetLatestEmailOperation>
export type GetLatestEmailResponses = JsonResponses<'test', GetLatestEmailOperation>

type GetEmailOperation = `GET ${typeof TEST_EMAILS_ID_PATH}`
export type GetEmailResponses = JsonResponses<'test', GetEmailOperation>

type GetEmailHtmlOperation = `GET ${typeof TEST_EMAILS_ID_HTML_PATH}`
export type GetEmailHtmlResponses = JsonResponses<'test', GetEmailHtmlOperation>

type ListMailboxOperation = `GET ${typeof TEST_MAILBOX_PATH}`
export type ListMailboxParams = QueryParams<'test', ListMailboxOperation>
export type ListMailboxResponses = JsonResponses<'test', ListMailboxOperation>

type ClearMailboxOperation = `DELETE ${typeof TEST_MAILBOX_PATH}`
export type ClearMailboxResponses = JsonResponses<'test', ClearMailboxOperation>

type GetLatestMailboxEmailOperation = `GET ${typeof TEST_MAILBOX_LATEST_PATH}`
export type GetLatestMailboxEmailParams = QueryParams<'test', GetLatestMailboxEmailOperation>
export type GetLatestMailboxEmailResponses = JsonResponses<'test', GetLatestMailboxEmailOperation>

type GetMailboxEmailOperation = `GET ${typeof TEST_MAILBOX_ID_PATH}`
export type GetMailboxEmailResponses = JsonResponses<'test', GetMailboxEmailOperation>

type GetMailboxEmailHtmlOperation = `GET ${typeof TEST_MAILBOX_ID_HTML_PATH}`
export type GetMailboxEmailHtmlResponses = JsonResponses<'test', GetMailboxEmailHtmlOperation>

type ListSmsOperation = `GET ${typeof TEST_SMS_PATH}`
export type ListSmsParams = { to?: string }
// Response verified against the ShopLab handler and its serializer.
export type ListSmsResponses = Omit<JsonResponses<'test', ListSmsOperation>, 200> & { 200: SmsMessage[] }

type ClearSmsOperation = `DELETE ${typeof TEST_SMS_PATH}`
export type ClearSmsResponses = JsonResponses<'test', ClearSmsOperation>

type GetLatestSmsOperation = `GET ${typeof TEST_SMS_LATEST_PATH}`
export type GetLatestSmsParams = QueryParams<'test', GetLatestSmsOperation> & { type?: string }
// Response verified against the ShopLab handler and its serializer.
export type GetLatestSmsResponses = Omit<JsonResponses<'test', GetLatestSmsOperation>, 200> & { 200: SmsMessage }

export class TestMailboxApi {
    constructor(private readonly request: APIRequestContext) {}

    listEmails(params?: ListEmailsParams): Promise<APIResponse> {
        return this.request.get(TEST_EMAILS_PATH, { params })
    }

    clearEmails(): Promise<APIResponse> {
        return this.request.delete(TEST_EMAILS_PATH)
    }

    getLatestEmail(params: GetLatestEmailParams): Promise<APIResponse> {
        return this.request.get(TEST_EMAILS_LATEST_PATH, { params })
    }

    getEmail(id: number | string): Promise<APIResponse> {
        return this.request.get(TEST_EMAILS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getEmailHtml(id: number | string): Promise<APIResponse> {
        return this.request.get(TEST_EMAILS_ID_HTML_PATH.replace('{id}', encodeURIComponent(id)))
    }

    listMailbox(params?: ListMailboxParams): Promise<APIResponse> {
        return this.request.get(TEST_MAILBOX_PATH, { params })
    }

    clearMailbox(): Promise<APIResponse> {
        return this.request.delete(TEST_MAILBOX_PATH)
    }

    getLatestMailboxEmail(params: GetLatestMailboxEmailParams): Promise<APIResponse> {
        return this.request.get(TEST_MAILBOX_LATEST_PATH, { params })
    }

    getMailboxEmail(id: number | string): Promise<APIResponse> {
        return this.request.get(TEST_MAILBOX_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getMailboxEmailHtml(id: number | string): Promise<APIResponse> {
        return this.request.get(TEST_MAILBOX_ID_HTML_PATH.replace('{id}', encodeURIComponent(id)))
    }

    listSms(params?: ListSmsParams): Promise<APIResponse> {
        return this.request.get(TEST_SMS_PATH, { params })
    }

    clearSms(): Promise<APIResponse> {
        return this.request.delete(TEST_SMS_PATH)
    }

    getLatestSms(params: GetLatestSmsParams): Promise<APIResponse> {
        return this.request.get(TEST_SMS_LATEST_PATH, { params })
    }
}
