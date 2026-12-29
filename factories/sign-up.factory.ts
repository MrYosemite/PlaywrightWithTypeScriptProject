import { randomUUID } from 'node:crypto'
import type { SignUpBody } from '../api/auth.api'
import { NORTHWIND_CALLBACK_PATH, NORTHWIND_CLIENT_ID, type NorthwindAuthorizeParams } from '../api/northwind-id.api'

export const VALID_PASSWORD = 'Password1!3!' as const

export const validSignUpBody = (overrides: Partial<SignUpBody> = {}): SignUpBody => ({
    firstName: 'Jamie',
    lastName: 'Reed',
    email: `shoplab-${randomUUID()}@example.test`,
    password: VALID_PASSWORD,
    confirmPassword: VALID_PASSWORD,
    acceptTerms: true,
    ...overrides,
})

export const northwindAuthorizeParams = (): NorthwindAuthorizeParams => ({
    client_id: NORTHWIND_CLIENT_ID,
    redirect_uri: `${process.env.SHOPLAB_BASE_URL ?? 'http://localhost:3000'}${NORTHWIND_CALLBACK_PATH}`,
    state: `st_${randomUUID()}`,
})
