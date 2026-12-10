export type ValidPasswordCase = {
    reason: string
    password: string
}

export type InvalidPasswordCase = ValidPasswordCase & {
    error: string
    code: string
    rule: string
}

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
