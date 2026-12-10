import type { APIRequestContext, APIResponse } from '@playwright/test'

// Northwind ID is the partner sign-in provider on its own origin (`partnerOrigin` from GET /version).
// Its pages are not in the ShopLab API contract, so the types below are written by hand.

const AUTHORIZE_PATH = '/id/authorize'
const APPROVE_PATH = '/id/approve'
const SIGN_OUT_PATH = '/id/signout'

export const NORTHWIND_CLIENT_ID = 'shoplab'
export const NORTHWIND_CALLBACK_PATH = '/shop/login/partner/callback'

export type NorthWindAuthorizeParams = { client_id: string; redirect_uri: string; state: string }
export type NorthWindSignInForm = NorthWindAuthorizeParams & { email: string; password: string }
export type NorthWindConsentForm = NorthWindAuthorizeParams & { decision: 'allow' | 'deny' }

export class NorthWindIdApi {
    constructor(private readonly request: APIRequestContext, private readonly partnerOrigin: string) {}

    openSignIn(params: NorthWindAuthorizeParams): Promise<APIResponse> {
        return this.request.get(`${this.partnerOrigin}${AUTHORIZE_PATH}`, { params, maxRedirects: 0 })
    }

    signIn(form: NorthWindSignInForm): Promise<APIResponse> {
        return this.request.post(`${this.partnerOrigin}${AUTHORIZE_PATH}`, { form, maxRedirects: 0 })
    }

    openConsent(params: NorthWindAuthorizeParams): Promise<APIResponse> {
        return this.request.get(`${this.partnerOrigin}${APPROVE_PATH}`, { params, maxRedirects: 0 })
    }

    answerConsent(form: NorthWindConsentForm): Promise<APIResponse> {
        return this.request.post(`${this.partnerOrigin}${APPROVE_PATH}`, { form, maxRedirects: 0 })
    }

    signOut(params: NorthWindAuthorizeParams): Promise<APIResponse> {
        return this.request.post(`${this.partnerOrigin}${SIGN_OUT_PATH}`, { form: params, maxRedirects: 0 })
    }
}
