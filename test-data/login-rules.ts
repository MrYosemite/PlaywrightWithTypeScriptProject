import type { LoginBody } from '../api/auth.api'

export const LOGIN_PAGE_PATH = '/shop/login'
export const DEFAULT_LOGGED_IN_PATH = '/shop/account'
export const CART_PATH = '/shop/cart'

export type Credentials = Pick<LoginBody, 'email' | 'password'>

export type ValidLoginEmailCase = {
    reason: string
    changeEmail: (email: string) => string
}

export type InvalidCredentialsCase = {
    reason: string
    changeCredentials: (user: Credentials) => Credentials
}

export type MissingCredentialsCase = {
    reason: string
    changes: Partial<Credentials>
    error: string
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
        { reason: 'stays signed in for 30 days with remember me', remember: true },
        { reason: 'is signed in only for the browser session without remember me', remember: false },
    ],
} as const

export const WRONG_PASSWORD = 'Wrong1!3!'

export const INVALID_CREDENTIALS_ERROR = { error: 'Invalid email or password.', code: 'invalid_credentials' } as const

export const INVALID_CREDENTIALS: InvalidCredentialsCase[] = [
    { reason: 'the password is wrong', changeCredentials: ({ email }) => ({ email, password: WRONG_PASSWORD }) },
    { reason: 'the password is in different letter case', changeCredentials: ({ email, password }) => ({ email, password: password.toLowerCase() }) },
    { reason: 'the password has a space after it', changeCredentials: ({ email, password }) => ({ email, password: `${password} ` }) },
    { reason: 'the email is not registered', changeCredentials: ({ password }) => ({ email: 'unknown@example.test', password }) },
    { reason: 'the email is not a valid email', changeCredentials: ({ password }) => ({ email: 'not-an-email', password }) },
]

export const EMPTY_EMAIL_ERROR = 'Enter your email address.'
export const EMPTY_PASSWORD_ERROR = 'Enter your password.'

export const MISSING_CREDENTIALS_CODE = 'validation_failed'

export const MISSING_CREDENTIALS: MissingCredentialsCase[] = [
    { reason: 'the email is empty', changes: { email: '' }, error: EMPTY_EMAIL_ERROR, fields: { email: EMPTY_EMAIL_ERROR } },
    { reason: 'the email contains only spaces', changes: { email: '   ' }, error: EMPTY_EMAIL_ERROR, fields: { email: EMPTY_EMAIL_ERROR } },
    { reason: 'the email is missing', changes: { email: undefined }, error: EMPTY_EMAIL_ERROR, fields: { email: EMPTY_EMAIL_ERROR } },
    { reason: 'the password is empty', changes: { password: '' }, error: EMPTY_PASSWORD_ERROR, fields: { password: EMPTY_PASSWORD_ERROR } },
    { reason: 'the password is missing', changes: { password: undefined }, error: EMPTY_PASSWORD_ERROR, fields: { password: EMPTY_PASSWORD_ERROR } },
    { reason: 'the email and the password are missing', changes: { email: undefined, password: undefined }, error: EMPTY_EMAIL_ERROR, fields: { email: EMPTY_EMAIL_ERROR, password: EMPTY_PASSWORD_ERROR } },
]

export const ACCOUNT_LOCKOUT = {
    maxFailedLogins: 5,
    error: 'Your account is locked after too many failed sign-in attempts. Try again in 15 minutes or reset your password.',
    code: 'account_locked',
    retryAfterSeconds: 900,
} as const

export const BLOCKED_ACCOUNTS = [
    { accountStatus: 'disabled', error: 'This account has been disabled.', code: 'account_disabled' },
    { accountStatus: 'unverified', error: 'Please confirm your e-mail address first.', code: 'email_not_verified' },
] as const

export const NOT_SIGNED_IN = { error: 'Authentication required', code: 'unauthenticated' } as const
