const SHOPLAB_TEST_VISA = {
    number: '4242424242424242',
    expMonth: 12,
    expYear: 2099,
    cvc: '123',
} as const

export const CUSTOMER_WITH_TWO_ADDRESSES_AND_NO_ORDERS = {
    name: 'Alex Morgan',
    email: 'alex@example.com',
    phone: '+49 30 1234567',
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Alex Morgan' },
    password: 'Passw0rd!',
    notes: 'customer (two addresses, no orders)'
} as const

export const CUSTOMER_FOR_PARALLEL_RUNS_1 = {
    name: 'Alex Morgan',
    email: 'alex+w1@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Alex Morgan' },
    password: 'Passw0rd!',
    notes: 'customers for parallel runs'
} as const

export const CUSTOMER_FOR_PARALLEL_RUNS_2 = {
    name: 'Alex Morgan',
    email: 'alex+w2@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Alex Morgan' },
    password: 'Passw0rd!',
    notes: 'customers for parallel runs'
} as const

export const CUSTOMER_FOR_PARALLEL_RUNS_3 = {
    name: 'Alex Morgan',
    email: 'alex+w3@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Alex Morgan' },
    password: 'Passw0rd!',
    notes: 'customers for parallel runs'
} as const

export const CUSTOMER_FOR_PARALLEL_RUNS_4 = {
    name: 'Alex Morgan',
    email: 'alex+w4@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Alex Morgan' },
    password: 'Passw0rd!',
    notes: 'customers for parallel runs'
} as const

export const CUSTOMER_FOR_PARALLEL_RUNS_5 = {
    name: 'Alex Morgan',
    email: 'alex+w5@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Alex Morgan' },
    password: 'Passw0rd!',
    notes: 'customers for parallel runs'
} as const

export const CUSTOMER_FOR_PARALLEL_RUNS_6 = {
    name: 'Alex Morgan',
    email: 'alex+w6@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Alex Morgan' },
    password: 'Passw0rd!',
    notes: 'customers for parallel runs'
} as const

export const CUSTOMER_FOR_PARALLEL_RUNS_7 = {
    name: 'Alex Morgan',
    email: 'alex+w7@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Alex Morgan' },
    password: 'Passw0rd!',
    notes: 'customers for parallel runs'
} as const

export const CUSTOMER_FOR_PARALLEL_RUNS_8 = {
    name: 'Alex Morgan',
    email: 'alex+w8@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Alex Morgan' },
    password: 'Passw0rd!',
    notes: 'customers for parallel runs'
} as const

export const CUSTOMER_FOR_PARALLEL_RUNS_9 = {
    name: 'Alex Morgan',
    email: 'alex+w9@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Alex Morgan' },
    password: 'Passw0rd!',
    notes: 'customers for parallel runs'
} as const

export const ADMIN_CASEY_BROOKS = {
    name: 'Casey Brooks',
    email: 'casey@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Casey Brooks' },
    password: 'Adm1n!Pass',
    notes: 'administrator'
} as const

export const CATALOGUE_MANAGER = {
    name: 'Casey Brooks',
    email: 'casey.catalogue@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Casey Brooks' },
    password: 'Adm1n!Pass',
    notes: 'catalogue manager'
} as const

export const CUSTOMER_WITH_ORDERS_IN_EVERY_STATUS = {
    name: 'Chris Walker',
    email: 'chris@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Chris Walker' },
    password: 'Passw0rd!',
    notes: 'customer with 12 orders in every status (order 510 can be returned)'
} as const

export const ADMIN_JORDAN_LEE = {
    name: 'Jordan Lee',
    email: 'jordan@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Jordan Lee' },
    password: 'Adm1n!Pass',
    notes: 'administrator'
} as const

export const CUSTOMER_WITH_ORDER_PLACED_TODAY = {
    name: 'Robin Park',
    email: 'robin@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Robin Park' },
    password: 'Passw0rd!',
    notes: 'customer with an order placed today'
} as const

export const SUPPORT_STAFF = {
    name: 'Robin Park',
    email: 'robin.support@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Robin Park' },
    password: 'Adm1n!Pass',
    notes: 'support staff'
} as const

export const CUSTOMER_WITH_UK_ADDRESS = {
    name: 'Sam Taylor',
    email: 'sam@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Sam Taylor' },
    password: 'Passw0rd!',
    notes: 'customer'
} as const

export const FINANCE_STAFF = {
    name: 'Sam Taylor',
    email: 'sam.finance@example.com',
    phone: null,
    testCard: { ...SHOPLAB_TEST_VISA, name: 'Sam Taylor' },
    password: 'Adm1n!Pass',
    notes: 'finance staff'
} as const

export const NORTHWIND_USER_WITHOUT_SHOPLAB_ACCOUNT = {
    email: 'jordan.partner@example.com',
    password: CUSTOMER_WITH_UK_ADDRESS.password,
    firstName: 'Jordan',
    lastName: 'Lee',
} as const