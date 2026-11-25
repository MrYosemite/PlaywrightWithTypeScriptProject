import { APIRequestContext, APIResponse } from "@playwright/test";

export type SignUpRequest = {
    firstName: string
    lastName: string
    email: string
    password: string
    confirmPassword: string
    birthYear?: number
    acceptTerms: boolean
    newsletter: boolean
}

export type CheckEmailAvailabilityRespone = {
    email: string
    available: boolean
}

export class AuthApi {    
    constructor(private readonly request: APIRequestContext) {}

    async signUp(body: SignUpRequest): Promise<APIResponse> {
            return this.request.post('/api/auth/register', { data: body })
        }

    async checkEmailAvailability(email: string): Promise<APIResponse> {
        return this.request.get('/api/auth/email-available', { params: { email: email }} )
    }

    async login(): Promise<APIResponse> {
        return this.request.post('/api/auth/login')
    }
    
    async logout(): Promise<APIResponse> {
        return this.request.post('/api/auth/logout')
    }
    
    async getMyProfile(): Promise<APIResponse> {
        return this.request.get('/api/auth/me')
    }

    async forgotPassword(): Promise<APIResponse> {
        return this.request.post('/api/auth/forgot-password')
    }
    
    async resetPassword(): Promise<APIResponse> {
        return this.request.post('/api/auth/reset-password')
    }
    
    async getAccessToken(): Promise<APIResponse> {
        return this.request.post('/api/auth/token')
    }

    async verifyEmail(): Promise<APIResponse> {
        return this.request.post('api/auth/verify-email')
    }

    async resendEmailVerification(): Promise<APIResponse> {
        return this.request.post('/api/auth/resend-verification')
    }

    async verifyOTP(): Promise<APIResponse> {
        return this.request.post('/api/auth/mfa/verify')
    }

    async resendOTP(): Promise<APIResponse> {
        return this.request.post('/api/auth/mfa/resend')
    }

    async continueWithNorthWindId(): Promise<APIResponse> {
        return this.request.post('/api/auth/partner')
    }

    async getMyPasskeys(): Promise<APIResponse> {
        return this.request.get('/api/me/passkeys')
    }

    async saveNewPasskey(): Promise<APIResponse> {
        return this.request.post('/api/me/passkeys')
    }

    async editPasskeyOptions(): Promise<APIResponse> {
        return this.request.post('/api/me/passkeys/options')
    }

    async deletePasskey(): Promise<APIResponse> {
        return this.request.delete('/api/me/passkeys/{id}')
    }

    async optionsToSighInWithPasskey(): Promise<APIResponse> {
        return this.request.post('/api/auth/passkey/options')
    }

    async singInWithPasskey(): Promise<APIResponse> {
        return this.request.post('/api/auth/passkey')
    }

    async emailSingleUseSignUpLink(): Promise<APIResponse> {
        return this.request.post('/api/auth/email-link')
    }
}
