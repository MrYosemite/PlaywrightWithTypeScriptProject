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
    { reason: 'is empty', name: '', error: (label) => `Enter your ${label}.`, code: 'validation_failed' },
    { reason: 'contains only spaces', name: '   ', error: (label) => `Enter your ${label}.`, code: 'validation_failed' },
    { reason: 'is more than 50 characters', name: 'a'.repeat(51), error: () => 'Must be at most 50 characters.', code: 'validation_failed' },
    { reason: 'contains a digit', name: 'J4mie', error: () => 'Names may contain letters, spaces, apostrophes and hyphens.', code: 'validation_failed' },
    { reason: 'contains a symbol', name: 'Jamie!', error: () => 'Names may contain letters, spaces, apostrophes and hyphens.', code: 'validation_failed' },
    { reason: 'contains only digits', name: '123', error: () => 'Names may contain letters, spaces, apostrophes and hyphens.', code: 'validation_failed' },
]
