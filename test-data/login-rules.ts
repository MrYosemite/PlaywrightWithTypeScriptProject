import type { LoginBody } from '../api/auth.api'
import { HTTP_STATUS } from './http-status'

export type Credentials = Pick<LoginBody, 'email' | 'password'>

export type ValidLoginEmailCase = {
    reason: string
    changeEmail: (email: string) => string
}

export type InvalidCredentialsCase = {
    reason: string
    changeCredentials: (user: Credentials) => Credentials
    error: string
    code: string
}

export type MissingCredentialsCase = {
    reason: string
    changes: Partial<Credentials>
    error: string
    code: string
    fields: Record<string, string>
}

export const VALID_LOGIN_EMAILS: ValidLoginEmailCase[] = [
    { reason: 'is exactly as registered', changeEmail: (email) => email },
    { reason: 'is in uppercase', changeEmail: (email) => email.toUpperCase() },
    { reason: 'has spaces around it', changeEmail: (email) => `  ${email}  ` },
]

export const LOGIN_ROLES = ['customer', 'admin'] as const

export const REMEMBER_ME = {
    cookieMaxAge: 'Max-Age=2592000',
    cases: [
        { reason: 'stays signed in for 30 days with remember me', remember: true, hasMaxAge: true },
        { reason: 'is signed in only for the browser session without remember me', remember: false, hasMaxAge: false },
    ],
} as const

export const INVALID_CREDENTIALS: InvalidCredentialsCase[] = [
    { reason: 'the password is wrong', changeCredentials: ({ email }) => ({ email, password: 'Wrong1!3!' }), error: 'Invalid email or password.', code: 'invalid_credentials' },
    { reason: 'the password is in different letter case', changeCredentials: ({ email, password }) => ({ email, password: password.toLowerCase() }), error: 'Invalid email or password.', code: 'invalid_credentials' },
    { reason: 'the password has a space before it', changeCredentials: ({ email, password }) => ({ email, password: ` ${password}` }), error: 'Invalid email or password.', code: 'invalid_credentials' },
    { reason: 'the password has a space after it', changeCredentials: ({ email, password }) => ({ email, password: `${password} ` }), error: 'Invalid email or password.', code: 'invalid_credentials' },
    { reason: 'the password contains only spaces', changeCredentials: ({ email }) => ({ email, password: '   ' }), error: 'Invalid email or password.', code: 'invalid_credentials' },
    { reason: 'the email is not registered', changeCredentials: ({ password }) => ({ email: 'unknown@example.test', password }), error: 'Invalid email or password.', code: 'invalid_credentials' },
    { reason: 'the email is not a valid email', changeCredentials: ({ password }) => ({ email: 'jamie', password }), error: 'Invalid email or password.', code: 'invalid_credentials' },
]

export const MISSING_CREDENTIALS: MissingCredentialsCase[] = [
    { reason: 'the email is empty', changes: { email: '' }, error: 'Enter your email address.', code: 'validation_failed', fields: { email: 'Enter your email address.' } },
    { reason: 'the email contains only spaces', changes: { email: '   ' }, error: 'Enter your email address.', code: 'validation_failed', fields: { email: 'Enter your email address.' } },
    { reason: 'the email is missing', changes: { email: undefined }, error: 'Enter your email address.', code: 'validation_failed', fields: { email: 'Enter your email address.' } },
    { reason: 'the password is empty', changes: { password: '' }, error: 'Enter your password.', code: 'validation_failed', fields: { password: 'Enter your password.' } },
    { reason: 'the password is missing', changes: { password: undefined }, error: 'Enter your password.', code: 'validation_failed', fields: { password: 'Enter your password.' } },
    { reason: 'the email and the password are missing', changes: { email: undefined, password: undefined }, error: 'Enter your email address.', code: 'validation_failed', fields: { email: 'Enter your email address.', password: 'Enter your password.' } },
]

export const ACCOUNT_LOCKOUT = {
    maxFailedLogins: 5,
    wrongPassword: 'Wrong1!3!',
    error: 'Your account is locked after too many failed sign-in attempts. Try again in 15 minutes or reset your password.',
    code: 'account_locked',
    retryAfterSeconds: 900,
} as const

export const BLOCKED_ACCOUNTS = [
    { accountStatus: 'disabled', httpStatus: HTTP_STATUS.forbidden, error: 'This account has been disabled.', code: 'account_disabled' },
    { accountStatus: 'unverified', httpStatus: HTTP_STATUS.forbidden, error: 'Please confirm your e-mail address first.', code: 'email_not_verified' },
    { accountStatus: 'locked', httpStatus: HTTP_STATUS.locked, error: ACCOUNT_LOCKOUT.error, code: ACCOUNT_LOCKOUT.code },
] as const

export const NOT_SIGNED_IN = { error: 'Authentication required', code: 'unauthenticated' } as const
