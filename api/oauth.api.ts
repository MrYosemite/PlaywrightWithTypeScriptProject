import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonResponses } from './generated/api-types'

const OAUTH_TOKEN_PATH = '/api/oauth/token'

type RequestClientCredentialsOperation = `POST ${typeof OAUTH_TOKEN_PATH}`
// Request fields come from the ShopLab handler.
export type RequestClientCredentialsBody = { grant_type: "client_credentials"; client_id?: string; client_secret?: string; scope?: string }
// Response verified against the ShopLab handler and its serializer.
export type RequestClientCredentialsResponses = Omit<JsonResponses<'v1', RequestClientCredentialsOperation>, 200> & { 200: { access_token: string; token_type: "Bearer"; expires_in: number; scope: string } }

export class OAuthApi {
    constructor(private readonly request: APIRequestContext) {}

    requestClientCredentials(body: RequestClientCredentialsBody, encoding: "json" | "form" = "form", authorization?: string): Promise<APIResponse> {
        return this.request.post(OAUTH_TOKEN_PATH, { ...(encoding === 'form' ? { form: body } : { data: body }), headers: authorization ? { Authorization: authorization } : undefined })
    }
}
