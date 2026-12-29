import { randomUUID } from 'node:crypto'

export const SIGN_UP_PAGE_PATH = '/shop/register'
export const SIGNED_UP_PATH = '/shop/account'

export type ValidPasswordCase = {
    reason: string
    password: string
}

export type InvalidPasswordCase = ValidPasswordCase & {
    error: string
    code: string
    rule: string
}

export type ValidNameCase = {
    reason: string
    name: string
}

export type InvalidNameCase = ValidNameCase & {
    error: (label: string) => string
    code: string
    rules: string[]
}

export type ValidEmailCase = {
    reason: string
    email: () => string
}

export type InvalidEmailCase = {
    reason: string
    email: string
    error: string
    code: string
    rules: string[]
}

export const NAME_FIELDS = [
    { field: 'firstName', label: 'first name' },
    { field: 'lastName', label: 'last name' },
] as const

export const VALID_PASSWORDS: ValidPasswordCase[] = [
    { reason: 'is 8 characters', password: 'Passwo!1' },
    { reason: 'is 64 characters', password: 'Pa!1'.repeat(16) },
]

export const INVALID_PASSWORDS: InvalidPasswordCase[] = [
    { reason: 'does not contain a symbol', password: 'Passw0rd', error: 'Password must contain a symbol.', code: 'validation_failed', rule: 'symbol' },
    { reason: 'does not contain a digit', password: 'Passw!rd', error: 'Password must contain a digit.', code: 'validation_failed', rule: 'digit' },
    { reason: 'does not contain an uppercase letter', password: 'passw!rd3', error: 'Password must contain an uppercase letter.', code: 'validation_failed', rule: 'upper' },
    { reason: 'does not contain a lowercase letter', password: 'PASSW!RD3', error: 'Password must contain a lowercase letter.', code: 'validation_failed', rule: 'lower' },
    { reason: 'is too common', password: 'Password123!', error: 'This password is too common. Choose one that is harder to guess.', code: 'password_too_common', rule: 'common' },
    { reason: 'is less than 8 characters', password: 'Passw!1', error: 'Password must be 8 to 64 characters long.', code: 'validation_failed', rule: 'length' },
    { reason: 'is more than 64 characters', password: 'Pas!1'.repeat(13), error: 'Password must be 8 to 64 characters long.', code: 'validation_failed', rule: 'length' },
]

export const VALID_NAMES: ValidNameCase[] = [
    { reason: 'is exactly 50 characters', name: 'a'.repeat(50) },
    { reason: 'contains non-Latin letters', name: 'Ζωή' },
    { reason: 'contains an apostrophe', name: "O'Brien" },
    { reason: 'contains a hyphen', name: 'Anne-Marie' },
    { reason: 'contains a space', name: 'Mary Ann' },
    { reason: 'has spaces around it', name: '  Jamie  ' },
    { reason: 'is 50 characters with spaces around it', name: '  ' + 'a'.repeat(50) + '  ' }
]

export const INVALID_NAMES: InvalidNameCase[] = [
    { reason: 'is empty', name: '', error: (label) => `Enter your ${label}.`, code: 'validation_failed', rules: [] },
    { reason: 'contains only spaces', name: '   ', error: (label) => `Enter your ${label}.`, code: 'validation_failed', rules: [] },
    { reason: 'is more than 50 characters', name: 'a'.repeat(51), error: () => 'Must be at most 50 characters.', code: 'validation_failed', rules: [] },
    { reason: 'contains a digit', name: 'J4mie', error: () => 'Names may contain letters, spaces, apostrophes and hyphens.', code: 'validation_failed', rules: [] },
    { reason: 'contains a symbol', name: 'Jamie!', error: () => 'Names may contain letters, spaces, apostrophes and hyphens.', code: 'validation_failed', rules: [] },
    { reason: 'contains only digits', name: '123', error: () => 'Names may contain letters, spaces, apostrophes and hyphens.', code: 'validation_failed', rules: [] },
]

export const VALID_EMAILS: ValidEmailCase[] = [
    { reason: 'is exactly 254 characters', email: () => randomUUID().padEnd(241, 'a') + '@example.test' },
    { reason: 'has 2 characters after the last dot', email: () => `shoplab-${randomUUID()}@example.co` },
    { reason: 'contains a plus sign', email: () => `shoplab-${randomUUID()}+tag@example.test` },
    { reason: 'contains a dot before the @', email: () => `shoplab.${randomUUID()}@example.test` },
    { reason: 'has a subdomain', email: () => `shoplab-${randomUUID()}@mail.example.test` },
    { reason: 'is in uppercase', email: () => `shoplab-${randomUUID()}@example.test`.toUpperCase() },
]

export const INVALID_EMAILS: InvalidEmailCase[] = [
    { reason: 'is empty', email: '', error: 'Enter your email address.', code: 'validation_failed', rules: [] },
    { reason: 'contains only spaces', email: '   ', error: 'Enter your email address.', code: 'validation_failed', rules: [] },
    { reason: 'does not contain an @', email: 'jamie.example.test', error: 'Enter a valid email address.', code: 'validation_failed', rules: [] },
    { reason: 'has nothing before the @', email: '@example.test', error: 'Enter a valid email address.', code: 'validation_failed', rules: [] },
    { reason: 'has nothing after the @', email: 'jamie@', error: 'Enter a valid email address.', code: 'validation_failed', rules: [] },
    { reason: 'contains two @', email: 'jamie@@example.test', error: 'Enter a valid email address.', code: 'validation_failed', rules: [] },
    { reason: 'has no dot in the domain', email: 'jamie@example', error: 'Enter a valid email address.', code: 'validation_failed', rules: [] },
    { reason: 'has only 1 character after the last dot', email: 'jamie@example.t', error: 'Enter a valid email address.', code: 'validation_failed', rules: [] },
    { reason: 'contains a space', email: 'jamie reed@example.test', error: 'Enter a valid email address.', code: 'validation_failed', rules: [] },
    { reason: 'starts with a space', email: ' jamie@example.test', error: 'Enter a valid email address.', code: 'validation_failed', rules: [] },
    { reason: 'ends with a space', email: 'jamie@example.test ', error: 'Enter a valid email address.', code: 'validation_failed', rules: [] },
    { reason: 'is more than 254 characters', email: 'a'.repeat(242) + '@example.test', error: 'Enter a valid email address.', code: 'validation_failed', rules: [] },
]

export const TERMS_NOT_ACCEPTED_ERROR = 'You must accept the terms and conditions.'

export const TERMS_NOT_ACCEPTED = [
    { reason: 'are missing', acceptTerms: undefined, error: TERMS_NOT_ACCEPTED_ERROR, code: 'validation_failed', rules: [] },
    { reason: 'are not accepted', acceptTerms: false as true, error: TERMS_NOT_ACCEPTED_ERROR, code: 'validation_failed', rules: [] },
]

export const MISSING_FIELDS = [
    { field: 'firstName', error: 'Enter your first name.', code: 'validation_failed', rules: [] },
    { field: 'lastName', error: 'Enter your last name.', code: 'validation_failed', rules: [] },
    { field: 'email', error: 'Enter your email address.', code: 'validation_failed', rules: [] },
    { field: 'password', error: 'Enter a password.', code: 'validation_failed', rules: ['length', 'upper', 'lower', 'digit', 'symbol'] },
    { field: 'confirmPassword', error: 'Passwords do not match.', code: 'validation_failed', rules: [] },
] as const

export const NEW_USER = { role: 'customer', idType: 'number' } as const

export const NEW_NORTHWIND_USER = { created: true, provider: 'northwind', idType: 'number' } as const

export const DUPLICATE_EMAIL = { error: 'An account with this email already exists.', code: 'email_taken' } as const

export const MISMATCHED_CONFIRM_PASSWORD = {
    confirmPassword: 'Password1!23!',
    error: 'Passwords do not match.',
    code: 'validation_failed',
    rules: [],
} as const

const EMAIL_NAME = 'jamie123'

export const PASSWORD_WITH_EMAIL_NAME = {
    email: `${EMAIL_NAME}@example.test`,
    password: `${EMAIL_NAME}!X`,
    error: 'Password must not contain your e-mail name.',
    code: 'validation_failed',
    rule: 'email',
} as const
