import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { FormRequest, JsonRequest, JsonResponses } from './generated/api-types'

const REGISTER_PATH = '/api/auth/register'
const LOGIN_PATH = '/api/auth/login'
const LOGOUT_PATH = '/api/auth/logout'
const MY_PROFILE_PATH = '/api/auth/me'
const FORGOT_PASSWORD_PATH = '/api/auth/forgot-password'
const RESET_PASSWORD_PATH = '/api/auth/reset-password'
const ACCESS_TOKEN_PATH = '/api/auth/token'
const REFRESH_TOKEN_PATH = '/api/auth/refresh'
const VERIFY_EMAIL_PATH = '/api/auth/verify-email'
const RESEND_EMAIL_VERIFICATION_PATH = '/api/auth/resend-verification'
const VERIFY_OTP_PATH = '/api/auth/mfa/verify'
const RESEND_OTP_PATH = '/api/auth/mfa/resend'
const PARTNER_PATH = '/api/auth/partner'
const PASSKEYS_PATH = '/api/me/passkeys'
const PASSKEY_CREATION_OPTIONS_PATH = '/api/me/passkeys/options'
const PASSKEY_PATH = '/api/me/passkeys/{id}'
const PASSKEY_SIGN_IN_OPTIONS_PATH = '/api/auth/passkey/options'
const PASSKEY_SIGN_IN_PATH = '/api/auth/passkey'
const EMAIL_AVAILABILITY_PATH = '/api/auth/email-available'
const EMAIL_LINK_PATH = '/api/auth/email-link'

type SignUpOperation = `POST ${typeof REGISTER_PATH}`
export type SignUpBody = JsonRequest<'v1', SignUpOperation>
export type SignUpResponses = JsonResponses<'v1', SignUpOperation>

type LoginOperation = `POST ${typeof LOGIN_PATH}`
export type LoginBody = JsonRequest<'v1', LoginOperation>
export type LoginResponses = JsonResponses<'v1', LoginOperation>

type LogoutOperation = `POST ${typeof LOGOUT_PATH}`
export type LogoutResponses = JsonResponses<'v1', LogoutOperation>

type GetMyProfileOperation = `GET ${typeof MY_PROFILE_PATH}`
export type GetMyProfileResponses = JsonResponses<'v1', GetMyProfileOperation>

type ForgotPasswordOperation = `POST ${typeof FORGOT_PASSWORD_PATH}`
export type ForgotPasswordBody = JsonRequest<'v1', ForgotPasswordOperation>
export type ForgotPasswordResponses = JsonResponses<'v1', ForgotPasswordOperation>

type ResetPasswordOperation = `POST ${typeof RESET_PASSWORD_PATH}`
export type ResetPasswordBody = JsonRequest<'v1', ResetPasswordOperation>
export type ResetPasswordResponses = JsonResponses<'v1', ResetPasswordOperation>

type GetAccessTokenOperation = `POST ${typeof ACCESS_TOKEN_PATH}`
export type GetAccessTokenForm = FormRequest<'v1', GetAccessTokenOperation>
export type GetAccessTokenBody = JsonRequest<'v1', GetAccessTokenOperation>
export type GetAccessTokenResponses = JsonResponses<'v1', GetAccessTokenOperation>

type RefreshTokenOperation = `POST ${typeof REFRESH_TOKEN_PATH}`
export type RefreshTokenBody = JsonRequest<'v1', RefreshTokenOperation>
export type RefreshTokenResponses = JsonResponses<'v1', RefreshTokenOperation>

type VerifyEmailOperation = `POST ${typeof VERIFY_EMAIL_PATH}`
export type VerifyEmailBody = JsonRequest<'v1', VerifyEmailOperation>
export type VerifyEmailResponses = JsonResponses<'v1', VerifyEmailOperation>

type ResendEmailVerificationOperation = `POST ${typeof RESEND_EMAIL_VERIFICATION_PATH}`
export type ResendEmailVerificationBody = JsonRequest<'v1', ResendEmailVerificationOperation>
export type ResendEmailVerificationResponses = JsonResponses<'v1', ResendEmailVerificationOperation>

type VerifyOtpOperation = `POST ${typeof VERIFY_OTP_PATH}`
export type VerifyOtpBody = JsonRequest<'v1', VerifyOtpOperation>
export type VerifyOtpResponses = JsonResponses<'v1', VerifyOtpOperation>

type ResendOtpOperation = `POST ${typeof RESEND_OTP_PATH}`
export type ResendOtpBody = JsonRequest<'v1', ResendOtpOperation>
export type ResendOtpResponses = JsonResponses<'v1', ResendOtpOperation>

type ContinueWithNorthWindOperation = `POST ${typeof PARTNER_PATH}`
export type ContinueWithNorthWindBody = JsonRequest<'v1', ContinueWithNorthWindOperation>
export type ContinueWithNorthWindResponses = JsonResponses<'v1', ContinueWithNorthWindOperation>

type GetMyPasskeysOperation = `GET ${typeof PASSKEYS_PATH}`
export type GetMyPasskeysResponses = JsonResponses<'v1', GetMyPasskeysOperation>

type SaveNewPasskeyOperation = `POST ${typeof PASSKEYS_PATH}`
export type SaveNewPasskeyBody = JsonRequest<'v1', SaveNewPasskeyOperation>
export type SaveNewPasskeyResponses = JsonResponses<'v1', SaveNewPasskeyOperation>

type PasskeyCreationOptionsOperation = `POST ${typeof PASSKEY_CREATION_OPTIONS_PATH}`
export type PasskeyCreationOptionsResponses = JsonResponses<'v1', PasskeyCreationOptionsOperation>

type DeletePasskeyOperation = `DELETE ${typeof PASSKEY_PATH}`
export type DeletePasskeyResponses = JsonResponses<'v1', DeletePasskeyOperation>

type PasskeySignInOptionsOperation = `POST ${typeof PASSKEY_SIGN_IN_OPTIONS_PATH}`
export type PasskeySignInOptionsResponses = JsonResponses<'v1', PasskeySignInOptionsOperation>

type PasskeySignInOperation = `POST ${typeof PASSKEY_SIGN_IN_PATH}`
export type PasskeySignInBody = JsonRequest<'v1', PasskeySignInOperation>
export type PasskeySignInResponses = JsonResponses<'v1', PasskeySignInOperation>

type CheckEmailAvailabilityOperation = `GET ${typeof EMAIL_AVAILABILITY_PATH}`
// ShopLab returns these fields, but the generated 200 schema is still unknown.
export type CheckEmailAvailabilityResponses =
    Omit<JsonResponses<'v1', CheckEmailAvailabilityOperation>, 200> & {
        200: { email: string; available: boolean }
    }

type SendSignInLinkOperation = `POST ${typeof EMAIL_LINK_PATH}`
export type SendSignInLinkBody = JsonRequest<'v1', SendSignInLinkOperation>
export type SendSignInLinkResponses = JsonResponses<'v1', SendSignInLinkOperation>

export class AuthApi {
    constructor(private readonly request: APIRequestContext) {}

    signUp(body: SignUpBody): Promise<APIResponse> {
        return this.request.post(REGISTER_PATH, { data: body })
    }

    login(body: LoginBody): Promise<APIResponse> {
        return this.request.post(LOGIN_PATH, { data: body })
    }

    logout(): Promise<APIResponse> {
        return this.request.post(LOGOUT_PATH)
    }

    getSignedInUser(): Promise<APIResponse> {
        return this.request.get(MY_PROFILE_PATH)
    }

    requestPasswordReset(email: string): Promise<APIResponse> {
        return this.request.post(FORGOT_PASSWORD_PATH, { data: { email } satisfies ForgotPasswordBody })
    }

    resetPassword(body: ResetPasswordBody): Promise<APIResponse> {
        return this.request.post(RESET_PASSWORD_PATH, { data: body })
    }

    getAccessToken(body: GetAccessTokenBody): Promise<APIResponse> {
        return this.request.post(ACCESS_TOKEN_PATH, { data: body })
    }

    getAccessTokenFromForm(form: GetAccessTokenForm): Promise<APIResponse> {
        return this.request.post(ACCESS_TOKEN_PATH, { form })
    }

    refreshToken(refreshToken: string): Promise<APIResponse> {
        return this.request.post(REFRESH_TOKEN_PATH, { data: { refresh_token: refreshToken } satisfies RefreshTokenBody })
    }

    verifyEmail(token: string): Promise<APIResponse> {
        return this.request.post(VERIFY_EMAIL_PATH, { data: { token } satisfies VerifyEmailBody })
    }

    resendEmailVerification(email: string): Promise<APIResponse> {
        return this.request.post(RESEND_EMAIL_VERIFICATION_PATH, { data: { email } satisfies ResendEmailVerificationBody })
    }

    verifyMfaChallenge(body: VerifyOtpBody): Promise<APIResponse> {
        return this.request.post(VERIFY_OTP_PATH, { data: body })
    }

    resendMfaSmsCode(challengeId: string): Promise<APIResponse> {
        return this.request.post(RESEND_OTP_PATH, { data: { challengeId } satisfies ResendOtpBody })
    }

    continueWithNorthWindId(body: ContinueWithNorthWindBody): Promise<APIResponse> {
        return this.request.post(PARTNER_PATH, { data: body })
    }

    getMyPasskeys(): Promise<APIResponse> {
        return this.request.get(PASSKEYS_PATH)
    }

    saveNewPasskey(body: SaveNewPasskeyBody): Promise<APIResponse> {
        return this.request.post(PASSKEYS_PATH, { data: body })
    }

    getPasskeyCreationOptions(): Promise<APIResponse> {
        return this.request.post(PASSKEY_CREATION_OPTIONS_PATH)
    }

    deletePasskey(id: string): Promise<APIResponse> {
        return this.request.delete(PASSKEY_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getPasskeySignInOptions(): Promise<APIResponse> {
        return this.request.post(PASSKEY_SIGN_IN_OPTIONS_PATH)
    }

    signInWithPasskey(body: PasskeySignInBody): Promise<APIResponse> {
        return this.request.post(PASSKEY_SIGN_IN_PATH, { data: body })
    }

    checkEmailAvailability(email: string): Promise<APIResponse> {
        return this.request.get(EMAIL_AVAILABILITY_PATH, { params: { email } })
    }

    sendSignInLink(body: SendSignInLinkBody): Promise<APIResponse> {
        return this.request.post(EMAIL_LINK_PATH, { data: body })
    }
}
