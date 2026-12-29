export const PRODUCTS_SORT_BY = {
    featured: 'featured',
    ascendingPrice: 'price-asc',
    descendingPrice: 'price-desc',
    ascendingName: 'name-asc',
    descendingName: 'name-desc',
    topRated: 'rating-desc',
    newest: 'newest'
} as const

export const PRODUCTS_COLOUR = {
    Beige: 'Beige',
    Black: 'Black',
    Blue: 'Blue',
    Green: 'Green',
    Grey: 'Grey',
    Navy: 'Navy',
    Ocean: 'Ocean',
    Red: 'Red',
    Steel: 'Steel',
    Sunset: 'Sunset',
    White: 'White',
} as const

export const PRODUCTS_CATEGORY = {
    Computers: 'Computers',
    Audio: 'Audio',
    Accessories: 'Accessories',
    Keyboards: 'Keyboards',
    Cables: 'Cables',
    HomeKitchen: 'Home & Kitchen',
    Apparel: 'Apparel',
    Bags: 'Bags'
} as const

export const ACCOUNT_MENU_SELECTIONS = {
    Profile: 'Profile',
    Orders: 'Orders',
    Addresses: 'Addresses',
    Wishlist: 'Wishlist',
    PaymentMethods: 'Payment methods',
    Notifications: 'Notifications',
    Security: 'Security',
    Privacy: 'Privacy',
    SignOut: 'Sign out'
} as const

export const ORDERS_STATUSES = {
    allStatuses: 'All statuses',
    waitingForPayment: 'Waiting for payment',
    placed: 'Placed',
    paid: 'Paid',
    packed: 'Packed',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
    returnRequested: 'Return requested',
    returned: 'Returned'
} as const
