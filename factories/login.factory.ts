import type { LoginBody } from '../api/auth.api'
import { CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS } from '../test-data/accounts'

export const validLoginBody = (overrides: Partial<LoginBody> = {}): LoginBody => ({
    email: CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS.email,
    password: CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS.password,
    ...overrides
})
