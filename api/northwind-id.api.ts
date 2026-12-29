import type { APIRequestContext, APIResponse } from '@playwright/test'

const AUTHORIZE_PATH = '/id/authorize'
const APPROVE_PATH = '/id/approve'
const SIGN_OUT_PATH = '/id/signout'

export const NORTHWIND_CLIENT_ID = 'shoplab'
export const NORTHWIND_CALLBACK_PATH = '/shop/login/partner/callback'

export type NorthwindAuthorizeParams = { client_id: string; redirect_uri: string; state: string }
export type NorthwindSignInForm = NorthwindAuthorizeParams & { email: string; password: string }
export type NorthwindConsentForm = NorthwindAuthorizeParams & { decision: 'allow' | 'deny' }

export class NorthwindIdApi {
    constructor(private readonly request: APIRequestContext, private readonly partnerOrigin: string) {}

    openSignIn(params: NorthwindAuthorizeParams): Promise<APIResponse> {
        return this.request.get(`${this.partnerOrigin}${AUTHORIZE_PATH}`, { params, maxRedirects: 0 })
    }

    signIn(form: NorthwindSignInForm): Promise<APIResponse> {
        return this.request.post(`${this.partnerOrigin}${AUTHORIZE_PATH}`, { form, maxRedirects: 0 })
    }

    openConsent(params: NorthwindAuthorizeParams): Promise<APIResponse> {
        return this.request.get(`${this.partnerOrigin}${APPROVE_PATH}`, { params, maxRedirects: 0 })
    }

    answerConsent(form: NorthwindConsentForm): Promise<APIResponse> {
        return this.request.post(`${this.partnerOrigin}${APPROVE_PATH}`, { form, maxRedirects: 0 })
    }

    signOut(params: NorthwindAuthorizeParams): Promise<APIResponse> {
        return this.request.post(`${this.partnerOrigin}${SIGN_OUT_PATH}`, { form: params, maxRedirects: 0 })
    }
}
