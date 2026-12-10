import { randomUUID } from 'node:crypto'
import type { ContinueWithNorthWindBody, SignUpBody } from '../api/auth.api'
import { NORTHWIND_CALLBACK_PATH, NORTHWIND_CLIENT_ID, NorthWindAuthorizeParams, NorthWindSignInForm } from '../api/northwind-id.api'
import { NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT } from '../test-data/accounts'

export const VALID_PASSWORD = 'Password1!3!' as const

export const validSignUpBody = (overrides: Partial<SignUpBody> = {}): SignUpBody => ({
    firstName: 'Mister',
    lastName: 'Yosemite',
    email: `shoplab-${randomUUID()}@example.test`,
    password: VALID_PASSWORD,
    confirmPassword: VALID_PASSWORD,
    acceptTerms: true,
    ...overrides,
})

export const validSignUpWithNorthWindBody = (overrides: Partial<NorthWindSignInForm> = {}): NorthWindSignInForm => ({
    client_id: NORTHWIND_CLIENT_ID,
    redirect_uri: `${process.env.SHOPLAB_BASE_URL ?? 'http://localhost:3000'}${NORTHWIND_CALLBACK_PATH}`,
    state: `st_${randomUUID()}`,
    email: NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT.email,
    password: NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT.password,
    ...overrides,
})