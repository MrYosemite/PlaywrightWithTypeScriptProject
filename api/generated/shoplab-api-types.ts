/**
 * Generated from the current ShopLab OpenAPI documents.
 * unknown means the document does not establish the shape at that position.
 * An optional requestBody indicates that the server does not require the body.
 * Formats, length limits and conditional rules still require runtime validation.
 */

export namespace PublicV1 {
    export interface Schemas {
        "CartGiftOptions": { "giftWrap": boolean; "message": string }
        "WishlistBoard": { "id": number; "name": string; "createdAt": string; "items": Array<{ "productId": number; "slug": string; "name": string; "sku": string; "price": number }> }
        "Passkey": { "id": string; "name": string; "createdAt": string; "lastUsedAt": string | null }
        "Error": { "error": string; "code"?: string; "requestId"?: string; "fields"?: Record<string, string>; "details"?: unknown; "rules"?: Array<string>; "retryAfterSeconds"?: number; "from"?: string; "to"?: string; "allowed"?: Array<string> }
        "ValidationError": (Schemas["Error"]) & (unknown)
        "User": { "id": number; "email": string; "name": string; "firstName": string; "lastName": string; "role": "customer" | "admin"; "status": "active" | "locked" | "disabled" | "unverified"; "phone"?: string | null; "avatarUrl"?: string | null; "emailVerified": boolean; "createdAt": string }
        "UserEnvelope": { "user": Schemas["User"] }
        "AdminUser": (Schemas["User"]) & ({ "failedLogins": number; "lockedUntil": string | null; "lastLoginAt": string | null; "orders": number })
        "AdminUserDetail": (Schemas["AdminUser"]) & ({ "addresses": Array<Schemas["Address"]> })
        "TokenPair": { "access_token": string; "token_type": "Bearer"; "expires_in": number; "refresh_token": string; "user": Schemas["User"] }
        "Session": { "id": string; "createdAt": string; "lastSeenAt": string; "current": boolean; "remember": boolean }
        "Address": { "id": number; "label": "Home" | "Work" | "Other"; "fullName": string; "line1": string; "line2": string; "city": string; "postalCode": string; "country": string; "phone": string; "isDefault": boolean }
        "AddressInput": { "label"?: "Home" | "Work" | "Other"; "fullName": string; "line1": string; "line2"?: string; "city": string; "postalCode": string; "country": string; "phone"?: string; "isDefault"?: boolean }
        "OrderAddress": { "fullName": string; "line1": string; "line2"?: string; "city": string; "postalCode": string; "country": string; "phone"?: string }
        "CheckoutAddressInput": { "addressId"?: number; "fullName"?: string; "line1"?: string; "line2"?: string; "city"?: string; "postalCode"?: string; "country"?: string; "phone"?: string; "save"?: boolean }
        "Variant": { "id": string; "sku": string; "options": Record<string, string>; "stock": number }
        "Product": { "id": number; "sku": string; "slug": string; "name": string; "category": string; "categoryName": string; "price": number; "compareAtPrice": number | null; "currency": "EUR"; "stock": number; "inStock": boolean; "featured": boolean; "status": "active" | "archived"; "rating": number | null; "reviewCount": number; "imageUrl": string; "description": string; "specs": Record<string, string>; "options": Array<{ "name": string; "values": Array<string> }>; "variants": Array<Schemas["Variant"]>; "createdAt": string; "locale"?: "de" | "fr" | "ar" | "ja"; "localizedName"?: string; "localizedDescription"?: string }
        "AdminProduct": (Schemas["Product"]) & ({ "version": number })
        "ProductInput": { "name"?: string; "slug"?: string; "sku"?: string; "category"?: string; "price"?: number | string; "compareAtPrice"?: number | string | null; "stock"?: number | string; "options"?: Array<{ "name": "colour" | "size"; "values": Array<string> }>; "variantStock"?: Record<string, number | string>; "description"?: string; "featured"?: boolean; "active"?: boolean }
        "Category": { "slug": string; "name": string; "productCount": number }
        "Review": { "id": number; "productId": number; "author": { "id": number; "name": string }; "rating": number; "title": string; "body": string; "verified": boolean; "createdAt": string; "helpful"?: number }
        "Suggestion": { "id": number; "slug": string; "name": string; "price": number; "imageUrl": string }
        "ProductStock": { "productId": number; "stock": number; "level": "in" | "low" | "out"; "variants": Array<{ "id": string; "stock": number }>; "checkedAt": string }
        "PostcodeDeliveryEstimate": { "productId": number; "postcode": string; "minDays": number; "maxDays": number; "from": string; "to": string; "express": boolean }
        "Deal": { "productId": number; "slug": string; "name": string; "imageUrl": string; "price": number; "wasPrice": number; "percentOff": number; "stock": number; "sold": number; "left": number }
        "DealPurchase": { "id": number; "name": string; "city": string; "productId": number; "product": string; "at": string }
        "Deals": { "sale": { "start": string; "end": string; "active": boolean; "ended": boolean; "now": string }; "deals": Array<Schemas["Deal"]>; "dailyPicks": Array<number>; "purchases": Array<Schemas["DealPurchase"]>; "purchaseCount": number }
        "Store": { "slug": string; "name": string; "city": string; "street": string; "postalCode": string; "phone": string; "lat": number; "lon": number; "clickAndCollect": boolean; "openNow": boolean; "closesAt": string | null; "localTime": string; "timeZone": string; "distanceKm"?: number; "hours": Array<{ "day": string; "open": string | null; "close": string | null }> }
        "GiftCardBalance": { "code": string; "balance": number; "initialValue": number; "currency": string; "expires": string }
        "GiftCardPurchase": { "id": string; "amount": number; "design": string; "recipients": Array<string>; "message": string; "sendAt": string; "status": "awaiting_payment"; "createdAt": string }
        "Engraving": { "id": string; "text": string; "font": "block" | "script" | "mono"; "colour": string; "x": number; "y": number }
        "DeliveryEstimate": { "minDays": number; "maxDays": number; "from": string; "to": string; "text"?: string }
        "ShippingMethod": { "code": "standard" | "express" | "next-day" | "international"; "label": string; "price": number; "estimate": Schemas["DeliveryEstimate"] }
        "Country": { "code": string; "name": string; "vatRate": number; "zone": string; "postalCodePattern": string; "postalCodeExample"?: string | null }
        "Facet": { "value"?: string | number; "label"?: string; "from"?: number; "to"?: number | null; "count": number }
        "ProductFacets": { "category"?: Array<Schemas["Facet"]>; "price"?: Array<Schemas["Facet"]>; "rating"?: Array<Schemas["Facet"]>; "colour"?: Array<Schemas["Facet"]> }
        "FaqEntry": { "id": number; "question": string; "answer": string }
        "CartLine": { "lineId": string; "productId": number; "variantId": string | null; "sku": string; "name": string; "variant"?: string | null; "unitPrice": number; "quantity": number; "lineTotal": number; "available": number; "unavailable": boolean; "imageUrl"?: string | null }
        "Cart": { "items": Array<Schemas["CartLine"]>; "count": number; "promo": { "code": string; "description"?: string; "active": boolean; "message"?: string } | null; "subtotal": number; "discount": number; "estimatedTotal": number; "freeShippingRemaining": number; "freeShipping": boolean; "currency": "EUR" }
        "Totals": { "subtotal": number; "discount": number; "shipping": number | null; "tax": number | null; "taxRate": number | null; "total": number }
        "Checkout": { "address": (Schemas["OrderAddress"]) | null; "addressId": number | null; "shippingMethod": string | null; "availableMethods": Array<(Schemas["ShippingMethod"]) & ({ "totals": Schemas["Totals"] })>; "totals": Schemas["Totals"]; "ready": boolean }
        "CardInput": { "number": string; "expMonth": number | string; "expYear": number | string; "cvc": string; "name": string }
        "PaymentToken": { "token": string; "brand": string; "last4": string; "expMonth": number; "expYear": number }
        "ActionRequired": { "status": "requires_action"; "intentId": string; "challengeUrl": string; "amount"?: number }
        "IntentStatus": { "status": "pending" | "succeeded" | "failed" | "cancelled" | "requires_action"; "attemptsLeft"?: number }
        "OrderCreated": { "order": Schemas["Order"]; "redirect": string }
        "OrderLine": { "lineId": string; "productId": number; "variantId": string | null; "sku": string | null; "name": string; "variant": string | null; "unitPrice": number; "quantity": number; "lineTotal": number; "returnedQuantity": number }
        "Payment": { "id": number; "status": "AUTHORISED" | "REFUNDED" | "PARTIALLY_REFUNDED"; "brand": string | null; "last4": string; "amount": number; "refunded": number }
        "ReturnItem": { "lineId": string; "quantity": number }
        "Return": { "id": number; "items": Array<Schemas["ReturnItem"]>; "reason": string; "comment": string | null; "status": "REQUESTED" | "APPROVED" | "REJECTED"; "refund": number; "rejectReason"?: string | null; "requestedAt": string; "decidedAt": string | null }
        "ReturnRequest": { "id": number; "orderId": number; "items": Array<Schemas["ReturnItem"]>; "reason": string; "comment": string | null; "status": "REQUESTED"; "refund": number; "requestedAt": string; "decidedAt": string | null }
        "Order": { "id": number; "number": string; "userId": number; "status": "PLACED" | "PAID" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURN_REQUESTED" | "RETURNED"; "statusLabel": string; "source": "store" | "api"; "createdAt": string; "items": Array<Schemas["OrderLine"]>; "itemCount": number; "subtotal": number; "discount": number; "promoCode": string | null; "shippingMethod": string | null; "shipping": number; "taxRate": number | null; "tax": number; "total": number; "currency": "EUR"; "shippingAddress": Schemas["OrderAddress"]; "payment": (Schemas["Payment"]) | null; "trackingNumber": string | null; "deliveredAt": string | null; "cancelReason": string | null; "cancelComment": string | null; "returns": Array<Schemas["Return"]>; "history": Array<{ "status": "PLACED" | "PAID" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURN_REQUESTED" | "RETURNED"; "at": string; "by": "customer" | "admin" | "system" }>; "allowedActions": Array<"pay" | "cancel" | "return">; "invoiceAvailable": boolean; "returnWindowEndsAt": string | null }
        "OrderInput": { "items": Array<{ "productId": number; "variantId"?: string | null; "quantity"?: number }>; "addressId"?: number; "address"?: Schemas["AddressInput"]; "shippingMethod": "standard" | "express" | "next-day" | "international"; "promoCode"?: string | null; "paymentToken"?: string | null }
        "OrderNote": { "id": number; "text": string; "at": string; "author": string | null }
        "AdminOrder": (Schemas["Order"]) & ({ "customer": { "id": number; "email": string | null; "name": string }; "notes": Array<Schemas["OrderNote"]>; "allowedTransitions": Array<"PLACED" | "PAID" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURN_REQUESTED" | "RETURNED"> })
        "StockChange": { "sku": string; "before": number; "after": number }
        "StockAdjustment": { "sku": string; "delta": number; "reason": "restock" | "damaged" | "correction" | "return" }
        "BulkResult": { "processed": Array<number>; "skipped": Array<{ "id": number; "reason": string; "code": string }> }
        "SalesReport": { "from": string; "to": string; "group": "day" | "week" | "month"; "rows": Array<{ "period": string; "orders": number; "items": number; "revenue": number }>; "totals": { "orders": number; "items": number; "revenue": number }; "topProducts": Array<{ "productId": number; "name": string; "quantity": number; "revenue": number }> }
        "AuditEntry": { "id": number; "at": string; "actorId": number | null; "actorEmail": string | null; "action": string; "targetType": string | null; "targetId": number | string | null; "details": unknown; "ip": string | null }
        "TicketMessage": { "author": "customer" | "agent"; "name": string; "text": string; "at": string }
        "TicketSummary": { "number": string; "subject": "Order" | "Payment" | "Return" | "Account" | "Other"; "status": "open" | "closed"; "orderId": number | null; "name": string; "email": string; "userId": number | null; "createdAt": string; "updatedAt": string; "attachment": { "filename": string; "type": string; "size": number } | null }
        "Ticket": (Schemas["TicketSummary"]) & ({ "messages": Array<Schemas["TicketMessage"]> })
        "TicketInput": { "name": string; "email": string; "subject": "Order" | "Payment" | "Return" | "Account" | "Other"; "orderId"?: number | string | null; "message": string; "consent": boolean | string }
        "ChatMessage": { "id": number; "author": "customer" | "agent" | "system"; "name": string; "text": string; "createdAt": string }
        "Conversation": { "id": number; "userId": number | null; "name": string; "email": string | null; "needsAgent": boolean; "createdAt": string; "updatedAt": string; "messageCount": number; "lastMessage": (Schemas["ChatMessage"]) | null; "messages"?: Array<Schemas["ChatMessage"]> }
        "Text": { "text": string }
        "PagedProducts": { "items": Array<Schemas["Product"]>; "total": number; "limit": number; "offset": number; "facets"?: Schemas["ProductFacets"]; "suggestion"?: string | null }
        "PagedAdminProducts": { "items": Array<Schemas["AdminProduct"]>; "total": number; "limit": number; "offset": number }
        "PagedOrders": { "items": Array<Schemas["Order"]>; "total": number; "limit": number; "offset": number }
        "PagedAdminOrders": { "items": Array<Schemas["AdminOrder"]>; "total": number; "limit": number; "offset": number }
        "PagedReviews": { "items": Array<Schemas["Review"]>; "total": number; "limit": number; "offset": number }
        "PagedAdminUsers": { "items": Array<Schemas["AdminUser"]>; "total": number; "limit": number; "offset": number }
        "PagedAuditEntries": { "items": Array<Schemas["AuditEntry"]>; "total": number; "limit": number; "offset": number }
        "PagedTicketSummaries": { "items": Array<Schemas["TicketSummary"]>; "total": number; "limit": number; "offset": number }
        "PagedSessions": { "items": Array<Schemas["Session"]>; "total": number; "limit": number; "offset": number }
        "PagedAddresses": { "items": Array<Schemas["Address"]>; "total": number; "limit": number; "offset": number }
        "PagedCategories": { "items": Array<Schemas["Category"]>; "total": number; "limit": number; "offset": number }
        "PagedConversations": { "items": Array<Schemas["Conversation"]>; "total": number; "limit": number; "offset": number }
    }

    export interface Operations {
        "POST /api/auth/register": {
            requestBody: { "application/json": { "firstName": string; "lastName": string; "email": string; "password": string; "confirmPassword": string; "acceptTerms": true } }
            responses: {
                201: { "application/json": Schemas["UserEnvelope"] }
                400: { "application/json": Schemas["ValidationError"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/login": {
            requestBody: { "application/json": { "email": string; "password": string; "remember"?: boolean } }
            responses: {
                200: { "application/json": Schemas["UserEnvelope"] | { "mfaRequired": true; "challengeId": string; "methods": Array<string> } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                423: { "application/json": Schemas["Error"] }
                429: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/logout": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/auth/me": {
            requestBody: never
            responses: {
                200: { "application/json": Schemas["UserEnvelope"] }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/forgot-password": {
            requestBody: { "application/json": { "email": string } }
            responses: {
                202: { "application/json": { "message": string } }
                400: { "application/json": Schemas["ValidationError"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                429: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/reset-password": {
            requestBody: { "application/json": { "token": string; "password": string; "confirmPassword": string } }
            responses: {
                200: { "application/json": { "message": string } }
                400: { "application/json": Schemas["ValidationError"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/users/me": {
            requestBody: never
            responses: {
                200: { "application/json": Schemas["User"] }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PATCH /api/users/me": {
            requestBody: { "application/json": { "firstName"?: string; "lastName"?: string; "displayName"?: string; "phone"?: string | null } }
            responses: {
                200: { "application/json": Schemas["User"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/users/me": {
            requestBody: { "application/json": { "confirm": "DELETE" } }
            responses: {
                204: void
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/password": {
            requestBody: { "application/json": { "currentPassword": string; "newPassword": string; "confirmPassword": string } }
            responses: {
                204: void
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/users/me/sessions": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number }
            responses: {
                200: { "application/json": Schemas["PagedSessions"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/users/me/sessions/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": string }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/users/{id}/avatar": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "image/svg+xml": string; "image/png": Uint8Array; "image/jpeg": Uint8Array; "image/webp": Uint8Array }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/users/me/addresses": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number }
            responses: {
                200: { "application/json": Schemas["PagedAddresses"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/addresses": {
            requestBody: { "application/json": Schemas["AddressInput"] }
            responses: {
                201: { "application/json": Schemas["Address"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/users/me/wishlist": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number }
            responses: {
                200: { "application/json": Schemas["PagedProducts"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/users/me/wishlist/{productId}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "productId": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/users/me/wishlist/{productId}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "productId": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/token": {
            requestBody: { "application/json": { "grant_type"?: "password"; "email"?: string; "username"?: string; "password": string }; "application/x-www-form-urlencoded": { "grant_type"?: "password"; "email"?: string; "username"?: string; "password": string } }
            responses: {
                200: { "application/json": Schemas["TokenPair"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                423: { "application/json": Schemas["Error"] }
                429: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/refresh": {
            requestBody: { "application/json": { "refresh_token": string } }
            responses: {
                200: { "application/json": Schemas["TokenPair"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/verify-email": {
            requestBody: { "application/json": { "token": string } }
            responses: {
                200: { "application/json": ({ "message": string }) & (Schemas["UserEnvelope"]) }
                400: { "application/json": Schemas["ValidationError"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/resend-verification": {
            requestBody: { "application/json": { "email": string } }
            responses: {
                202: { "application/json": { "message": string } }
                400: { "application/json": Schemas["ValidationError"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/users/me/avatar": {
            requestBody: { "multipart/form-data": { "avatar": Uint8Array } }
            responses: {
                200: { "application/json": { "avatarUrl": string } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                413: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/users/me/avatar": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/users/me/addresses/{id}": {
            requestBody: { "application/json": Schemas["AddressInput"] }
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["Address"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/users/me/addresses/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/mfa/verify": {
            requestBody: { "application/json": { "challengeId": string; "code": string; "method"?: "totp" | "sms" | "recovery"; "remember"?: boolean; "rememberDevice"?: boolean } }
            responses: {
                200: { "application/json": Schemas["UserEnvelope"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/mfa/resend": {
            requestBody: { "application/json": { "challengeId": string } }
            responses: {
                202: { "application/json": { "sent": boolean } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                429: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/users/me/mfa": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/users/me/mfa": {
            requestBody: { "application/json": { "password": string; "code": string } }
            responses: {
                204: void
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/mfa/totp": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/users/me/mfa/qr.svg": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/mfa/totp/confirm": {
            requestBody: { "application/json": { "code": string } }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/mfa/sms": {
            requestBody: { "application/json": { "phone": string } }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/mfa/sms/confirm": {
            requestBody: { "application/json": { "code": string } }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/mfa/recovery-codes": {
            requestBody: { "application/json": { "password": string } }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/users/me/notifications": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/users/me/notifications": {
            requestBody: { "application/json": { "email"?: boolean; "sms"?: boolean; "newsletter"?: boolean } }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/newsletter/confirm": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/newsletter/unsubscribe": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/email": {
            requestBody: { "application/json": { "newEmail": string; "password": string } }
            responses: {
                202: { "application/json": { "pendingEmail": string } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/email/confirm": {
            requestBody: { "application/json": { "token": string } }
            responses: {
                200: { "application/json": Schemas["UserEnvelope"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/users/me/cards": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/cards": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/users/me/cards/{id}/default": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/users/me/cards/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/data-export": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/users/me/data-export/{jobId}": {
            requestBody: never
            pathParameters: { "jobId": string }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/users/me/deletion": {
            requestBody: { "application/json": { "password": string } }
            responses: {
                202: { "application/json": { "deletionScheduledFor": string } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/users/me/deletion": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/categories": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number }
            responses: {
                200: { "application/json": Schemas["PagedCategories"] }
                400: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/products": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number; "q"?: string; "category"?: string; "minPrice"?: number; "maxPrice"?: number; "inStock"?: boolean; "rating"?: number; "featured"?: boolean; "sort"?: "relevance" | "featured" | "price" | "-price" | "name" | "-name" | "rating" | "-rating" | "createdAt" | "-createdAt"; "order"?: "asc" | "desc" }
            responses: {
                200: { "application/json": Schemas["PagedProducts"] }
                400: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/products/{idOrSlug}": {
            requestBody: never
            pathParameters: { "idOrSlug": string }
            responses: {
                200: { "application/json": Schemas["Product"] }
                304: void
                404: { "application/json": Schemas["Error"] }
                410: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/products/{id}/recommendations": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/products/{id}/reviews": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number; "sort"?: "-createdAt" | "-rating" | "rating" | "createdAt"; "order"?: "asc" | "desc" }
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["PagedReviews"] }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                410: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/products/{id}/reviews": {
            requestBody: { "application/json": { "rating": number; "title": string; "body": string } }
            pathParameters: { "id": number }
            responses: {
                201: { "application/json": Schemas["Review"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                410: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/reviews/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/search/suggestions": {
            requestBody: never
            queryParameters: { "q"?: string }
            responses: {
                200: { "application/json": Array<Schemas["Suggestion"]> }
                400: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/shipping-methods": {
            requestBody: never
            queryParameters: { "country": string }
            responses: {
                200: { "application/json": Array<Schemas["ShippingMethod"]> }
                400: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/faq": {
            requestBody: never
            responses: {
                200: { "application/json": Array<Schemas["FaqEntry"]> }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/countries": {
            requestBody: never
            responses: {
                200: { "application/json": Array<Schemas["Country"]> }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/cart": {
            requestBody: never
            responses: {
                200: { "application/json": Schemas["Cart"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/cart": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/cart/items": {
            requestBody: { "application/json": { "productId": number; "variantId"?: string | null; "quantity"?: number } }
            responses: {
                201: { "application/json": Schemas["Cart"] }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                410: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PATCH /api/cart/items/{lineId}": {
            requestBody: { "application/json": { "quantity": number } }
            pathParameters: { "lineId": string }
            responses: {
                200: { "application/json": Schemas["Cart"] }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                410: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/cart/items/{lineId}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "lineId": string }
            responses: {
                200: { "application/json": Schemas["Cart"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/cart/promo": {
            requestBody: { "application/json": { "code": string } }
            responses: {
                200: { "application/json": Schemas["Cart"] }
                400: { "application/json": Schemas["ValidationError"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/cart/promo": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": Schemas["Cart"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/checkout": {
            requestBody: never
            responses: {
                200: { "application/json": Schemas["Checkout"] }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/checkout/address": {
            requestBody: { "application/json": Schemas["CheckoutAddressInput"] }
            responses: {
                200: { "application/json": Schemas["Checkout"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/checkout/shipping-method": {
            requestBody: { "application/json": { "code": "standard" | "express" | "next-day" | "international" } }
            responses: {
                200: { "application/json": Schemas["Checkout"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/payment-tokens": {
            requestBody: { "application/json": Schemas["CardInput"] }
            headerParameters: { "Idempotency-Key"?: string }
            responses: {
                201: { "application/json": Schemas["PaymentToken"] }
                400: { "application/json": Schemas["ValidationError"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/checkout/place-order": {
            requestBody: { "application/json": { "paymentToken": string; "acceptTerms": true } }
            headerParameters: { "Idempotency-Key"?: string }
            responses: {
                201: { "application/json": Schemas["OrderCreated"] }
                202: { "application/json": Schemas["ActionRequired"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                402: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/payment-intents/{id}/challenge": {
            requestBody: { "application/json": { "code": string } }
            pathParameters: { "id": string }
            responses: {
                200: { "application/json": Schemas["IntentStatus"] }
                400: { "application/json": Schemas["ValidationError"] }
                402: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/payment-intents/{id}/cancel": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": string }
            responses: {
                200: { "application/json": Schemas["IntentStatus"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/checkout/complete": {
            requestBody: { "application/json": { "intentId": string } }
            headerParameters: { "Idempotency-Key"?: string }
            responses: {
                201: { "application/json": Schemas["OrderCreated"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/orders": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number; "status"?: string; "q"?: string; "from"?: string; "to"?: string; "sort"?: "-createdAt" | "createdAt" | "total" | "-total" | "status"; "order"?: "asc" | "desc" }
            responses: {
                200: { "application/json": Schemas["PagedOrders"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/orders": {
            requestBody: { "application/json": Schemas["OrderInput"] }
            headerParameters: { "Idempotency-Key"?: string }
            responses: {
                201: { "application/json": Schemas["Order"] }
                202: { "application/json": Schemas["ActionRequired"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                402: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/orders/export.csv": {
            requestBody: never
            queryParameters: { "status"?: string; "q"?: string; "from"?: string; "to"?: string; "sort"?: "-createdAt" | "createdAt" | "total" | "-total" | "status"; "order"?: "asc" | "desc" }
            responses: {
                200: { "text/csv": string }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/orders/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["Order"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/orders/{id}/pay": {
            requestBody: { "application/json": { "paymentToken": string } }
            pathParameters: { "id": number }
            headerParameters: { "Idempotency-Key"?: string }
            responses: {
                200: { "application/json": Schemas["Order"] }
                202: { "application/json": Schemas["ActionRequired"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                402: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/orders/{id}/cancel": {
            requestBody: { "application/json": { "reason": "changed_mind" | "found_cheaper" | "ordered_by_mistake" | "delivery_too_slow" | "other"; "comment"?: string } }
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["Order"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/orders/{id}/returns": {
            requestBody: { "application/json": { "items": Array<Schemas["ReturnItem"]>; "reason": "damaged" | "wrong_item" | "not_as_described" | "no_longer_needed" | "other"; "comment"?: string } }
            pathParameters: { "id": number }
            responses: {
                201: { "application/json": Schemas["ReturnRequest"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/orders/{id}/events": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/orders/{id}/invoice.pdf": {
            requestBody: never
            queryParameters: { "disposition"?: "inline" | "attachment" }
            pathParameters: { "id": number }
            responses: {
                200: { "application/pdf": Uint8Array }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/support/tickets": {
            requestBody: { "application/json": Schemas["TicketInput"]; "multipart/form-data": (Schemas["TicketInput"]) & ({ "attachment"?: Uint8Array }) }
            responses: {
                201: { "application/json": { "number": string; "status": "open" } }
                400: { "application/json": Schemas["ValidationError"] }
                413: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                429: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/support/tickets": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number }
            responses: {
                200: { "application/json": Schemas["PagedTicketSummaries"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/support/tickets/{number}": {
            requestBody: never
            pathParameters: { "number": string }
            responses: {
                200: { "application/json": Schemas["Ticket"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/support/tickets/{number}/messages": {
            requestBody: { "application/json": Schemas["Text"] }
            pathParameters: { "number": string }
            responses: {
                201: { "application/json": Schemas["TicketMessage"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/products": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number; "q"?: string; "category"?: string; "status"?: "active" | "archived" | "all"; "sort"?: "id" | "-id" | "name" | "-name" | "sku" | "-sku" | "price" | "-price" | "stock" | "-stock" | "createdAt" | "-createdAt"; "order"?: "asc" | "desc" }
            responses: {
                200: { "application/json": Schemas["PagedAdminProducts"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/products": {
            requestBody: { "application/json": (Schemas["ProductInput"]) & (unknown) }
            responses: {
                201: { "application/json": Schemas["AdminProduct"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/products/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["AdminProduct"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/admin/products/{id}": {
            requestBody: { "application/json": (Schemas["ProductInput"]) & (unknown) }
            pathParameters: { "id": number }
            headerParameters: { "If-Match": string }
            responses: {
                200: { "application/json": Schemas["AdminProduct"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                412: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                428: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PATCH /api/admin/products/{id}": {
            requestBody: { "application/json": Schemas["ProductInput"] }
            pathParameters: { "id": number }
            headerParameters: { "If-Match": string }
            responses: {
                200: { "application/json": Schemas["AdminProduct"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                412: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                428: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/admin/products/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/products/{id}/restore": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["AdminProduct"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/inventory/adjust": {
            requestBody: { "application/json": Schemas["StockAdjustment"] | { "items": Array<Schemas["StockAdjustment"]> } }
            responses: {
                200: { "application/json": Array<Schemas["StockChange"]> }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/orders": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number; "status"?: string; "q"?: string; "from"?: string; "to"?: string; "source"?: "store" | "api"; "sort"?: "id" | "-id" | "createdAt" | "-createdAt" | "total" | "-total" | "status" | "-status"; "order"?: "asc" | "desc" }
            responses: {
                200: { "application/json": Schemas["PagedAdminOrders"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/orders/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["AdminOrder"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/orders/{id}/transition": {
            requestBody: { "application/json": { "to": "PLACED" | "PAID" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURN_REQUESTED" | "RETURNED"; "trackingNumber"?: string; "reason"?: string; "note"?: string } }
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["AdminOrder"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/orders/{id}/notes": {
            requestBody: { "application/json": { "text": string } }
            pathParameters: { "id": number }
            responses: {
                201: { "application/json": Schemas["OrderNote"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/users": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number; "q"?: string; "role"?: "customer" | "admin"; "status"?: "active" | "locked" | "disabled" | "unverified"; "sort"?: string; "order"?: "asc" | "desc" }
            responses: {
                200: { "application/json": Schemas["PagedAdminUsers"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/users/export.csv": {
            requestBody: never
            queryParameters: { "ids"?: string; "q"?: string; "role"?: "customer" | "admin"; "status"?: "active" | "locked" | "disabled" | "unverified" }
            responses: {
                200: { "text/csv": string }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/users/bulk": {
            requestBody: { "application/json": { "action": "lock" | "unlock" | "disable" | "enable" | "delete"; "ids": Array<number> } }
            responses: {
                200: { "application/json": Schemas["BulkResult"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/users/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["AdminUserDetail"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PATCH /api/admin/users/{id}": {
            requestBody: { "application/json": { "firstName"?: string; "lastName"?: string; "displayName"?: string; "role"?: "customer" | "admin"; "status"?: "active" | "locked" | "disabled" } }
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["AdminUser"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/admin/users/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/users/{id}/password-reset": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                202: { "application/json": { "message": string } }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                429: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/reports/sales": {
            requestBody: never
            queryParameters: { "from"?: string; "to"?: string; "group"?: "day" | "week" | "month" }
            responses: {
                200: { "application/json": Schemas["SalesReport"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/reports/sales.csv": {
            requestBody: never
            queryParameters: { "from"?: string; "to"?: string; "group"?: "day" | "week" | "month" }
            responses: {
                200: { "text/csv": string }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/audit": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number; "action"?: string; "actor"?: string; "from"?: string; "to"?: string }
            responses: {
                200: { "application/json": Schemas["PagedAuditEntries"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/support/tickets": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number; "status"?: "open" | "closed"; "q"?: string }
            responses: {
                200: { "application/json": Schemas["PagedTicketSummaries"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/support/tickets/{number}": {
            requestBody: never
            pathParameters: { "number": string }
            responses: {
                200: { "application/json": Schemas["Ticket"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PATCH /api/admin/support/tickets/{number}": {
            requestBody: { "application/json": { "status": "open" | "closed" } }
            pathParameters: { "number": string }
            responses: {
                200: { "application/json": Schemas["Ticket"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/support/tickets/{number}/reply": {
            requestBody: { "application/json": Schemas["Text"] }
            pathParameters: { "number": string }
            responses: {
                201: { "application/json": Schemas["TicketMessage"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/webhooks": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/webhooks": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/webhooks/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PATCH /api/admin/webhooks/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/admin/webhooks/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/webhooks/{id}/deliveries": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/webhooks/{id}/deliveries/{deliveryId}/redeliver": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number; "deliveryId": string }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/webhooks/{id}/rotate-secret": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/webhooks/{id}/test": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/api-keys": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/api-keys": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/admin/api-keys/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/imports": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/imports/samples/{name}": {
            requestBody: never
            pathParameters: { "name": string }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/imports/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/admin/imports/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/imports/{id}/errors.csv": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/permissions": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/orders/{id}/refunds": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/orders/{id}/refunds": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/flags": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/search/status": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/chat/messages": {
            requestBody: never
            queryParameters: { "after"?: number }
            responses: {
                200: { "application/json": Array<Schemas["ChatMessage"]> }
                400: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/chat/messages": {
            requestBody: { "application/json": Schemas["Text"] }
            responses: {
                201: { "application/json": Schemas["ChatMessage"] }
                400: { "application/json": Schemas["ValidationError"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/chat/stream": {
            requestBody: never
            responses: {
                200: { "text/event-stream": string }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/chat/conversations": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number }
            responses: {
                200: { "application/json": Schemas["PagedConversations"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/chat/conversations/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["Conversation"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/chat/conversations/{id}/messages": {
            requestBody: { "application/json": Schemas["Text"] }
            pathParameters: { "id": number }
            responses: {
                201: { "application/json": Schemas["ChatMessage"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/versions": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/v1/openapi.json": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/v1/openapi.yaml": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/v2/openapi.json": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/v2/openapi.yaml": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/openapi.yaml": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/schemas": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/schemas/{version}/{file}": {
            requestBody: never
            pathParameters: { "version": string; "file": string }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/experiments": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/events": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/client-errors": {
            requestBody: { "application/json": { "message": string; "stack"?: string; "url"?: string; "requestId"?: string; "kind"?: "error" | "unhandledrejection" | "console.error" }; "text/plain": { "message": string; "stack"?: string; "url"?: string; "requestId"?: string; "kind"?: "error" | "unhandledrejection" | "console.error" } }
            responses: {
                202: { "application/json": { "id": number } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/jobs/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/i18n/{file}": {
            requestBody: never
            pathParameters: { "file": string }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/i18n": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/oauth/token": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/payments/webhook": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/users/me/events": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/graphql": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/graphql": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/graphql/schema.graphql": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/search/suggest": {
            requestBody: never
            queryParameters: { "q"?: string }
            responses: {
                200: { "application/json": Array<Schemas["Suggestion"]> }
                400: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/products/{id}/stock": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["ProductStock"] }
                404: { "application/json": Schemas["Error"] }
                410: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/products/{id}/delivery-estimate": {
            requestBody: never
            queryParameters: { "postcode"?: string }
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["PostcodeDeliveryEstimate"] }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                410: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/products/{id}/notify-me": {
            requestBody: { "application/json": { "email": string } }
            pathParameters: { "id": number }
            responses: {
                201: { "application/json": { "productId": number; "email": string; "message": string } }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                410: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/reviews/{id}/helpful": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": { "reviewId": number; "helpful": number; "alreadyVoted": boolean } }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/reviews/{id}/photos": {
            requestBody: { "multipart/form-data": { "photos": Array<Uint8Array> } }
            pathParameters: { "id": number }
            responses: {
                201: { "application/json": { "reviewId": number; "photos": Array<{ "name": string; "bytes": number; "type": string }> } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                413: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/deals": {
            requestBody: never
            responses: {
                200: { "application/json": Schemas["Deals"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/deals/stream": {
            requestBody: never
            responses: {
                200: { "text/event-stream": string }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/stores": {
            requestBody: never
            queryParameters: { "lat"?: number; "lon"?: number; "postcode"?: string }
            responses: {
                200: { "application/json": Array<Schemas["Store"]> }
                400: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/stores/{slug}": {
            requestBody: never
            pathParameters: { "slug": string }
            responses: {
                200: { "application/json": Schemas["Store"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/challenge": {
            requestBody: { "application/json": { "position": number; "durationMs": number } }
            responses: {
                201: { "application/json": { "token": string } }
                400: { "application/json": Schemas["ValidationError"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/gift-cards/balance": {
            requestBody: { "application/json": { "code": string; "pin": string; "challengeToken"?: string } }
            responses: {
                200: { "application/json": Schemas["GiftCardBalance"] }
                400: { "application/json": Schemas["ValidationError"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                423: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/gift-cards/purchases": {
            requestBody: { "application/json": { "amount": number; "design"?: string; "recipients": Array<string>; "message"?: string; "sendAt"?: string } }
            responses: {
                201: { "application/json": Schemas["GiftCardPurchase"] }
                400: { "application/json": Schemas["ValidationError"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/engravings": {
            requestBody: { "application/json": { "productId": number; "variantId"?: string | null; "text": string; "font": string; "colour": string; "x": number; "y": number } }
            responses: {
                201: { "application/json": { "engraving": Schemas["Engraving"]; "priceAddOn": number; "cart": Schemas["Cart"] } }
                400: { "application/json": Schemas["ValidationError"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/partner": {
            requestBody: { "application/json": { "code": string; "state": string } }
            responses: {
                200: { "application/json": { "user": { "id": number; "name": string; "email": string }; "created": boolean; "provider": "northwind" } }
                400: { "application/json": Schemas["ValidationError"] }
                403: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/checkout/pickup": {
            requestBody: { "application/json": { "store": string; "date": string; "time": string } }
            responses: {
                200: { "application/json": { "store": string; "storeName": string; "date": string; "time": string } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/pickups/{id}/handover": {
            requestBody: { "application/json": { "code": string; "time": string; "signature": string; "strokes": number } }
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": { "id": string; "orderId": number; "status": "collected"; "handover": { "date": string; "time": string; "collector": string | null } } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                409: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/orders/{id}/pickup/collector": {
            requestBody: { "application/json": { "name": string; "signature": string; "strokes": number } }
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": { "orderId": number; "collector": string; "code": string } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/geo/addresses": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/geo/regions": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/geo/cities": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/geo/postcode": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/addresses": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/checkout/delivery-slots": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/checkout/delivery": {
            requestBody: { "application/json": { "date": string; "slot": string; "instructions"?: string } }
            responses: {
                200: { "application/json": { "date": string; "slot": string; "instructions": string } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/cart/gift-options": {
            requestBody: never
            responses: {
                200: { "application/json": Schemas["CartGiftOptions"] }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/cart/gift-options": {
            requestBody: { "application/json": { "giftWrap"?: boolean; "message"?: string } }
            responses: {
                200: { "application/json": Schemas["CartGiftOptions"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/payments/authorise": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/payments/current": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "OPTIONS /api/me": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/me": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PATCH /api/me": {
            requestBody: { "application/json": { "firstName"?: string; "lastName"?: string; "displayName"?: string; "phone"?: string | null; "timeZone"?: string; "marketingOptIn"?: boolean } }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/me/avatar": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/me/sessions": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/me/notification-topics": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/wishlist/boards": {
            requestBody: never
            responses: {
                200: { "application/json": Array<Schemas["WishlistBoard"]> }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/wishlist/boards": {
            requestBody: { "application/json": { "name": string } }
            responses: {
                201: { "application/json": Schemas["WishlistBoard"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PATCH /api/wishlist/boards/{id}": {
            requestBody: { "application/json": { "name": string } }
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["WishlistBoard"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/wishlist/boards/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/wishlist/boards/{id}/items": {
            requestBody: { "application/json": { "items": Array<number> } }
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["WishlistBoard"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/wishlist/boards/{id}/items": {
            requestBody: { "application/json": { "productId": number; "fromBoard"?: number | null; "position"?: number } }
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["WishlistBoard"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/wishlist/boards/{id}/items/{productId}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number; "productId": number }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/returns/{id}/photos": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/returns/{id}/photos": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/returns/{id}/photos/{photoId}": {
            requestBody: never
            pathParameters: { "id": number; "photoId": string }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/returns/{id}/photos/{photoId}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number; "photoId": string }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/returns/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/orders/{id}/documents": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/account/export": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/account/export/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/account/export/{id}/download": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/account/clear-site-data": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/support/articles/{slug}/feedback": {
            requestBody: { "application/json": { "helpful": boolean } }
            pathParameters: { "slug": string }
            responses: {
                200: { "application/json": { "slug": string; "helpful": boolean; "yes": number; "no": number } }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/support/human-check": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/support/human-check": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/challenge/verify": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/me/passkeys": {
            requestBody: never
            responses: {
                200: { "application/json": Array<Schemas["Passkey"]> }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/me/passkeys": {
            requestBody: { "application/json": { "id": string; "clientDataJSON": string; "publicKey": string; "name"?: string } }
            responses: {
                201: { "application/json": Schemas["Passkey"] }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/me/passkeys/options": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": { "challenge": string; "rp": { "name": string }; "user": { "id": string; "name": string; "displayName": string }; "pubKeyCredParams": Array<{ "type": "public-key"; "alg": number }>; "timeout": number; "attestation": "none"; "authenticatorSelection": { "residentKey": "preferred"; "userVerification": "preferred" }; "excludeCredentials": Array<{ "type": "public-key"; "id": string }> } }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /api/me/passkeys/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": string }
            responses: {
                204: void
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/passkey/options": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": { "challenge": string; "timeout": number; "userVerification": "preferred" } }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/passkey": {
            requestBody: { "application/json": { "id": string; "clientDataJSON": string; "authenticatorData": string; "signature": string } }
            responses: {
                200: { "application/json": (Schemas["UserEnvelope"]) & ({ "redirect": string }) }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/auth/email-available": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/auth/email-link": {
            requestBody: { "application/json": { "email": string; "next"?: string } }
            responses: {
                202: { "application/json": { "message": string } }
                400: { "application/json": Schemas["ValidationError"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/token": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/me": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/reports/sales.json": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/reports/sales.png": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/reports/sales.pdf": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/reports/sales.xlsx": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/reports/Umsaetze-{month}.csv": {
            requestBody: never
            pathParameters: { "month": string }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/orders/stream": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/logs/stream": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/moderation": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/moderation/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/fulfilment": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/fulfilment/{id}/move": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/admin/promotions": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/promotions": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/admin/roles/{role}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "role": string }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /api/admin/templates/{key}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "key": string }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "POST /api/admin/templates/{key}/send": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "key": string }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                401: { "application/json": Schemas["Error"] }
                403: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                415: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/orders/{id}/packing-slip.txt": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                401: { "application/json": Schemas["Error"] }
                404: { "application/json": Schemas["Error"] }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /api/openapi.json": {
            requestBody: never
            responses: {
                200: { "application/json": { "openapi": string; "info": unknown; "servers"?: Array<unknown>; "tags"?: Array<unknown>; "paths": unknown; "components"?: unknown } }
                500: { "application/json": Schemas["Error"] }
                503: { "application/json": Schemas["Error"] }
            }
        }
        "GET /health": {
            requestBody: never
            responses: {
                200: { "application/json": { "status": "ok" } }
            }
        }
    }

    export type Request<Operation extends keyof Operations> = Operations[Operation]["requestBody"]
    export type Response<Operation extends keyof Operations, Status extends keyof Operations[Operation]["responses"]> =
        Operations[Operation]["responses"][Status]
}

export namespace PublicV2 {
    export interface Schemas {
        "CartGiftOptions": { "giftWrap": boolean; "message": string }
        "WishlistBoard": { "id": number; "name": string; "createdAt": string; "items": Array<{ "productId": number; "slug": string; "name": string; "sku": string; "price": number }> }
        "Passkey": { "id": string; "name": string; "createdAt": string; "lastUsedAt": string | null }
        "Error": { "error": string; "code"?: string; "requestId"?: string; "fields"?: Record<string, string>; "details"?: unknown; "rules"?: Array<string>; "retryAfterSeconds"?: number; "from"?: string; "to"?: string; "allowed"?: Array<string> }
        "ValidationError": (Schemas["Error"]) & (unknown)
        "User": { "id": number; "email": string; "name": string; "firstName": string; "lastName": string; "role": "customer" | "admin"; "status": "active" | "locked" | "disabled" | "unverified"; "phone"?: string | null; "avatarUrl"?: string | null; "emailVerified": boolean; "createdAt": string }
        "UserEnvelope": { "user": Schemas["User"] }
        "AdminUser": (Schemas["User"]) & ({ "failedLogins": number; "lockedUntil": string | null; "lastLoginAt": string | null; "orders": number })
        "AdminUserDetail": (Schemas["AdminUser"]) & ({ "addresses": Array<Schemas["Address"]> })
        "TokenPair": { "access_token": string; "token_type": "Bearer"; "expires_in": number; "refresh_token": string; "user": Schemas["User"] }
        "Session": { "id": string; "createdAt": string; "lastSeenAt": string; "current": boolean; "remember": boolean }
        "Address": { "id": number; "label": "Home" | "Work" | "Other"; "fullName": string; "line1": string; "line2": string; "city": string; "postalCode": string; "country": string; "phone": string; "isDefault": boolean }
        "AddressInput": { "label"?: "Home" | "Work" | "Other"; "fullName": string; "line1": string; "line2"?: string; "city": string; "postalCode": string; "country": string; "phone"?: string; "isDefault"?: boolean }
        "OrderAddress": { "fullName": string; "line1": string; "line2"?: string; "city": string; "postalCode": string; "country": string; "phone"?: string }
        "CheckoutAddressInput": { "addressId"?: number; "fullName"?: string; "line1"?: string; "line2"?: string; "city"?: string; "postalCode"?: string; "country"?: string; "phone"?: string; "save"?: boolean }
        "Variant": { "id": string; "sku": string; "options": Record<string, string>; "stock": number }
        "Product": { "id": number; "sku": string; "slug": string; "name": string; "category": string; "categoryName": string; "price": number; "compareAtPrice": number | null; "currency": "EUR"; "stock": number; "inStock": boolean; "featured": boolean; "status": "active" | "archived"; "rating": number | null; "reviewCount": number; "imageUrl": string; "description": string; "specs": Record<string, string>; "options": Array<{ "name": string; "values": Array<string> }>; "variants": Array<Schemas["Variant"]>; "createdAt": string; "locale"?: "de" | "fr" | "ar" | "ja"; "localizedName"?: string; "localizedDescription"?: string }
        "AdminProduct": (Schemas["Product"]) & ({ "version": number })
        "ProductInput": { "name"?: string; "slug"?: string; "sku"?: string; "category"?: string; "price"?: number | string; "compareAtPrice"?: number | string | null; "stock"?: number | string; "options"?: Array<{ "name": "colour" | "size"; "values": Array<string> }>; "variantStock"?: Record<string, number | string>; "description"?: string; "featured"?: boolean; "active"?: boolean }
        "Category": { "slug": string; "name": string; "productCount": number }
        "Review": { "id": number; "productId": number; "author": { "id": number; "name": string }; "rating": number; "title": string; "body": string; "verified": boolean; "createdAt": string; "helpful"?: number }
        "Suggestion": { "id": number; "slug": string; "name": string; "price": number; "imageUrl": string }
        "ProductStock": { "productId": number; "stock": number; "level": "in" | "low" | "out"; "variants": Array<{ "id": string; "stock": number }>; "checkedAt": string }
        "PostcodeDeliveryEstimate": { "productId": number; "postcode": string; "minDays": number; "maxDays": number; "from": string; "to": string; "express": boolean }
        "Deal": { "productId": number; "slug": string; "name": string; "imageUrl": string; "price": number; "wasPrice": number; "percentOff": number; "stock": number; "sold": number; "left": number }
        "DealPurchase": { "id": number; "name": string; "city": string; "productId": number; "product": string; "at": string }
        "Deals": { "sale": { "start": string; "end": string; "active": boolean; "ended": boolean; "now": string }; "deals": Array<Schemas["Deal"]>; "dailyPicks": Array<number>; "purchases": Array<Schemas["DealPurchase"]>; "purchaseCount": number }
        "Store": { "slug": string; "name": string; "city": string; "street": string; "postalCode": string; "phone": string; "lat": number; "lon": number; "clickAndCollect": boolean; "openNow": boolean; "closesAt": string | null; "localTime": string; "timeZone": string; "distanceKm"?: number; "hours": Array<{ "day": string; "open": string | null; "close": string | null }> }
        "GiftCardBalance": { "code": string; "balance": number; "initialValue": number; "currency": string; "expires": string }
        "GiftCardPurchase": { "id": string; "amount": number; "design": string; "recipients": Array<string>; "message": string; "sendAt": string; "status": "awaiting_payment"; "createdAt": string }
        "Engraving": { "id": string; "text": string; "font": "block" | "script" | "mono"; "colour": string; "x": number; "y": number }
        "DeliveryEstimate": { "minDays": number; "maxDays": number; "from": string; "to": string; "text"?: string }
        "ShippingMethod": { "code": "standard" | "express" | "next-day" | "international"; "label": string; "price": number; "estimate": Schemas["DeliveryEstimate"] }
        "Country": { "code": string; "name": string; "vatRate": number; "zone": string; "postalCodePattern": string; "postalCodeExample"?: string | null }
        "Facet": { "value"?: string | number; "label"?: string; "from"?: number; "to"?: number | null; "count": number }
        "ProductFacets": { "category"?: Array<Schemas["Facet"]>; "price"?: Array<Schemas["Facet"]>; "rating"?: Array<Schemas["Facet"]>; "colour"?: Array<Schemas["Facet"]> }
        "FaqEntry": { "id": number; "question": string; "answer": string }
        "CartLine": { "lineId": string; "productId": number; "variantId": string | null; "sku": string; "name": string; "variant"?: string | null; "unitPrice": number; "quantity": number; "lineTotal": number; "available": number; "unavailable": boolean; "imageUrl"?: string | null }
        "Cart": { "items": Array<Schemas["CartLine"]>; "count": number; "promo": { "code": string; "description"?: string; "active": boolean; "message"?: string } | { "code": string; "description"?: string; "active": boolean; "message"?: string }; "subtotal": number; "discount": number; "estimatedTotal": number; "freeShippingRemaining": number; "freeShipping": boolean; "currency": "EUR" }
        "Totals": { "subtotal": number; "discount": number; "shipping": number | null; "tax": number | null; "taxRate": number | null; "total": number }
        "Checkout": { "address": Schemas["OrderAddress"] | null; "addressId": number | null; "shippingMethod": string | null; "availableMethods": Array<(Schemas["ShippingMethod"]) & ({ "totals": Schemas["Totals"] })>; "totals": Schemas["Totals"]; "ready": boolean }
        "CardInput": { "number": string; "expMonth": number | string; "expYear": number | string; "cvc": string; "name": string }
        "PaymentToken": { "token": string; "brand": string; "last4": string; "expMonth": number; "expYear": number }
        "ActionRequired": { "status": "requires_action"; "intentId": string; "challengeUrl": string; "amount"?: number }
        "IntentStatus": { "status": "pending" | "succeeded" | "failed" | "cancelled" | "requires_action"; "attemptsLeft"?: number }
        "OrderCreated": { "order": Schemas["Order"]; "redirect": string }
        "OrderLine": { "lineId": string; "productId": number; "variantId": string | null; "sku": string | null; "name": string; "variant": string | null; "unitPrice": number; "quantity": number; "lineTotal": number; "returnedQuantity": number }
        "Payment": { "id": number; "status": "AUTHORISED" | "REFUNDED" | "PARTIALLY_REFUNDED"; "brand": string | null; "last4": string; "amount": number; "refunded": number }
        "ReturnItem": { "lineId": string; "quantity": number }
        "Return": { "id": number; "items": Array<Schemas["ReturnItem"]>; "reason": string; "comment": string | null; "status": "REQUESTED" | "APPROVED" | "REJECTED"; "refund": number; "rejectReason"?: string | null; "requestedAt": string; "decidedAt": string | null }
        "ReturnRequest": { "id": number; "orderId": number; "items": Array<Schemas["ReturnItem"]>; "reason": string; "comment": string | null; "status": "REQUESTED"; "refund": number; "requestedAt": string; "decidedAt": string | null }
        "Order": { "id": number; "number": string; "userId": number; "status": "PLACED" | "PAID" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURN_REQUESTED" | "RETURNED"; "statusLabel": string; "source": "store" | "api"; "createdAt": string; "items": Array<Schemas["OrderLine"]>; "itemCount": number; "subtotal": number; "discount": number; "promoCode": string | null; "shippingMethod": string | null; "shipping": number; "taxRate": number | null; "tax": number; "total": number; "currency": "EUR"; "shippingAddress": Schemas["OrderAddress"]; "payment": Schemas["Payment"] | null; "trackingNumber": string | null; "deliveredAt": string | null; "cancelReason": string | null; "cancelComment": string | null; "returns": Array<Schemas["Return"]>; "history": Array<{ "status": "PLACED" | "PAID" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURN_REQUESTED" | "RETURNED"; "at": string; "by": "customer" | "admin" | "system" }>; "allowedActions": Array<"pay" | "cancel" | "return">; "invoiceAvailable": boolean; "returnWindowEndsAt": string | null }
        "OrderInput": { "items": Array<{ "productId": number; "variantId"?: string | null; "quantity"?: number }>; "addressId"?: number; "address"?: Schemas["AddressInput"]; "shippingMethod": "standard" | "express" | "next-day" | "international"; "promoCode"?: string | null; "paymentToken"?: string | null }
        "OrderNote": { "id": number; "text": string; "at": string; "author": string | null }
        "AdminOrder": (Schemas["Order"]) & ({ "customer": { "id": number; "email": string | null; "name": string }; "notes": Array<Schemas["OrderNote"]>; "allowedTransitions": Array<"PLACED" | "PAID" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURN_REQUESTED" | "RETURNED"> })
        "StockChange": { "sku": string; "before": number; "after": number }
        "StockAdjustment": { "sku": string; "delta": number; "reason": "restock" | "damaged" | "correction" | "return" }
        "BulkResult": { "processed": Array<number>; "skipped": Array<{ "id": number; "reason": string; "code": string }> }
        "SalesReport": { "from": string; "to": string; "group": "day" | "week" | "month"; "rows": Array<{ "period": string; "orders": number; "items": number; "revenue": number }>; "totals": { "orders": number; "items": number; "revenue": number }; "topProducts": Array<{ "productId": number; "name": string; "quantity": number; "revenue": number }> }
        "AuditEntry": { "id": number; "at": string; "actorId": number | null; "actorEmail": string | null; "action": string; "targetType": string | null; "targetId": number | string | null; "details": unknown; "ip": string | null }
        "TicketMessage": { "author": "customer" | "agent"; "name": string; "text": string; "at": string }
        "TicketSummary": { "number": string; "subject": "Order" | "Payment" | "Return" | "Account" | "Other"; "status": "open" | "closed"; "orderId": number | null; "name": string; "email": string; "userId": number | null; "createdAt": string; "updatedAt": string; "attachment": { "filename": string; "type": string; "size": number } | { "filename": string; "type": string; "size": number } }
        "Ticket": (Schemas["TicketSummary"]) & ({ "messages": Array<Schemas["TicketMessage"]> })
        "TicketInput": { "name": string; "email": string; "subject": "Order" | "Payment" | "Return" | "Account" | "Other"; "orderId"?: number | string | null; "message": string; "consent": boolean | string }
        "ChatMessage": { "id": number; "author": "customer" | "agent" | "system"; "name": string; "text": string; "createdAt": string }
        "Conversation": { "id": number; "userId": number | null; "name": string; "email": string | null; "needsAgent": boolean; "createdAt": string; "updatedAt": string; "messageCount": number; "lastMessage": Schemas["ChatMessage"] | null; "messages"?: Array<Schemas["ChatMessage"]> }
        "EmailSummary": { "id": number; "to": string; "subject": string; "type": string; "createdAt": string; "read": boolean }
        "Email": (Schemas["EmailSummary"]) & ({ "from": string; "text": string; "html": string; "links": Array<string>; "headers"?: Record<string, string>; "messageId"?: string })
        "Text": { "text": string }
        "Flags": unknown
        "FlagsResponse": { "flags": Schemas["Flags"]; "defaults": Schemas["Flags"] }
        "Clock": { "mode": "system" | "frozen" | "offset"; "now": string; "offsetMs"?: number; "scope"?: "global" | "namespace" }
        "Bug": { "id": string; "title": string; "area": string; "component"?: string; "severity"?: "critical" | "major" | "minor"; "enabled": boolean; "description": string; "detectedBy": string }
        "LatencyRule": { "id": string; "method": string; "path": string; "ms": number; "times": number | null }
        "FaultRule": { "id": string; "method": string; "path": string; "action": "respond" | "close" | "hang" | "delay-then-respond"; "status": number; "count": number; "remaining": number | null; "body"?: unknown; "headers": Record<string, string>; "hangMs": number; "delayMs": number }
        "Echo": { "method": string; "path": string; "query": Record<string, string>; "headers": Record<string, string>; "cookies": Record<string, string>; "body": unknown }
        "Sms": { "id": number; "to": string; "text": string; "type": string; "createdAt": string }
        "PagedProducts": { "items": Array<Schemas["Product"]>; "total": number; "limit": number; "offset": number; "facets"?: Schemas["ProductFacets"]; "suggestion"?: string | null }
        "PagedAdminProducts": { "items": Array<Schemas["AdminProduct"]>; "total": number; "limit": number; "offset": number }
        "PagedOrders": { "items": Array<Schemas["Order"]>; "total": number; "limit": number; "offset": number }
        "PagedAdminOrders": { "items": Array<Schemas["AdminOrder"]>; "total": number; "limit": number; "offset": number }
        "PagedReviews": { "items": Array<Schemas["Review"]>; "total": number; "limit": number; "offset": number }
        "PagedAdminUsers": { "items": Array<Schemas["AdminUser"]>; "total": number; "limit": number; "offset": number }
        "PagedEmails": { "items": Array<Schemas["EmailSummary"]>; "total": number; "limit": number; "offset": number }
        "PagedAuditEntries": { "items": Array<Schemas["AuditEntry"]>; "total": number; "limit": number; "offset": number }
        "PagedTicketSummaries": { "items": Array<Schemas["TicketSummary"]>; "total": number; "limit": number; "offset": number }
        "PagedSessions": { "items": Array<Schemas["Session"]>; "total": number; "limit": number; "offset": number }
        "PagedAddresses": { "items": Array<Schemas["Address"]>; "total": number; "limit": number; "offset": number }
        "PagedCategories": { "items": Array<Schemas["Category"]>; "total": number; "limit": number; "offset": number }
        "PagedConversations": { "items": Array<Schemas["Conversation"]>; "total": number; "limit": number; "offset": number }
        "Money": { "amount": number; "currency": string }
        "CategoryRef": { "slug": string; "name": string }
        "Page": { "next": string | null; "prev": string | null; "limit": number }
        "ProductV2": { "id": number; "sku": string; "slug": string; "name": string; "category": Schemas["CategoryRef"]; "price": Schemas["Money"]; "compareAtPrice": Schemas["Money"] | null; "currency": "EUR"; "stock": number; "inStock": boolean; "featured": boolean; "status": "active" | "archived"; "rating": number | null; "reviewCount": number; "imageUrl": string; "description": string; "specs": Record<string, string>; "options": Array<{ "name": string; "values": Array<string> }>; "variants": Array<Schemas["Variant"]>; "createdAt": string; "locale"?: "de" | "fr" | "ar" | "ja"; "localizedName"?: string; "localizedDescription"?: string }
        "OrderV2": { "id": number; "number": string; "userId": number; "status": "pending_payment" | "placed" | "paid" | "packed" | "shipped" | "delivered" | "cancelled" | "return_requested" | "returned"; "statusLabel": string; "source": "store" | "api"; "createdAt": string; "items": Array<{ "unitPrice"?: Schemas["Money"]; "lineTotal"?: Schemas["Money"] }>; "itemCount": number; "subtotal": Schemas["Money"]; "discount": Schemas["Money"]; "promoCode": string | null; "shippingMethod": string | null; "shipping": Schemas["Money"]; "taxRate": number | null; "tax": Schemas["Money"]; "total": Schemas["Money"]; "currency": "EUR"; "shippingAddress": Schemas["OrderAddress"]; "payment": Schemas["Payment"] | null; "trackingNumber": string | null; "deliveredAt": string | null; "cancelReason": string | null; "cancelComment": string | null; "returns": Array<unknown>; "history": Array<{ "status": string; "at": string; "by"?: string }>; "invoiceAvailable": boolean; "returnWindowEndsAt": string | null; "links": { "self": string; "cancel"?: string; "return"?: string; "pay"?: string; "invoice"?: string } }
        "ProductPage": { "data": Array<Schemas["ProductV2"]>; "page": Schemas["Page"] }
        "OrderPage": { "data": Array<Schemas["OrderV2"]>; "page": Schemas["Page"] }
        "ReviewPage": { "data": Array<Schemas["Review"]>; "page": Schemas["Page"] }
        "CategoryPage": { "data": Array<Schemas["Category"]>; "page": Schemas["Page"] }
        "Problem": { "type": string; "title": string; "status": number; "detail": string; "instance": string; "code": string; "requestId": string; "errors": Array<{ "pointer": string; "detail": string }>; "details"?: unknown; "retryAfterSeconds"?: number; "rules"?: Array<string> }
    }

    export interface Operations {
        "GET /api/v2/products": {
            requestBody: never
            queryParameters: { "cursor"?: string; "limit"?: number }
            responses: {
                200: { "application/json": Schemas["ProductPage"] }
                400: { "application/problem+json": Schemas["Problem"] }
                401: { "application/problem+json": Schemas["Problem"] }
                404: { "application/problem+json": Schemas["Problem"] }
                422: { "application/problem+json": Schemas["Problem"] }
                428: { "application/problem+json": Schemas["Problem"] }
                429: { "application/problem+json": Schemas["Problem"] }
                500: { "application/problem+json": Schemas["Problem"] }
            }
        }
        "GET /api/v2/products/{idOrSlug}": {
            requestBody: never
            pathParameters: { "idOrSlug": string }
            responses: {
                200: { "application/json": Schemas["ProductV2"] }
                400: { "application/problem+json": Schemas["Problem"] }
                401: { "application/problem+json": Schemas["Problem"] }
                404: { "application/problem+json": Schemas["Problem"] }
                422: { "application/problem+json": Schemas["Problem"] }
                428: { "application/problem+json": Schemas["Problem"] }
                429: { "application/problem+json": Schemas["Problem"] }
                500: { "application/problem+json": Schemas["Problem"] }
            }
        }
        "GET /api/v2/products/{id}/reviews": {
            requestBody: never
            queryParameters: { "cursor"?: string; "limit"?: number }
            pathParameters: { "id": string }
            responses: {
                200: { "application/json": Schemas["ReviewPage"] }
                400: { "application/problem+json": Schemas["Problem"] }
                401: { "application/problem+json": Schemas["Problem"] }
                404: { "application/problem+json": Schemas["Problem"] }
                422: { "application/problem+json": Schemas["Problem"] }
                428: { "application/problem+json": Schemas["Problem"] }
                429: { "application/problem+json": Schemas["Problem"] }
                500: { "application/problem+json": Schemas["Problem"] }
            }
        }
        "GET /api/v2/products/{id}/recommendations": {
            requestBody: never
            queryParameters: { "cursor"?: string; "limit"?: number }
            pathParameters: { "id": string }
            responses: {
                200: { "application/json": Schemas["ProductPage"] }
                400: { "application/problem+json": Schemas["Problem"] }
                401: { "application/problem+json": Schemas["Problem"] }
                404: { "application/problem+json": Schemas["Problem"] }
                422: { "application/problem+json": Schemas["Problem"] }
                428: { "application/problem+json": Schemas["Problem"] }
                429: { "application/problem+json": Schemas["Problem"] }
                500: { "application/problem+json": Schemas["Problem"] }
            }
        }
        "GET /api/v2/categories": {
            requestBody: never
            queryParameters: { "cursor"?: string; "limit"?: number }
            responses: {
                200: { "application/json": Schemas["CategoryPage"] }
                400: { "application/problem+json": Schemas["Problem"] }
                401: { "application/problem+json": Schemas["Problem"] }
                404: { "application/problem+json": Schemas["Problem"] }
                422: { "application/problem+json": Schemas["Problem"] }
                428: { "application/problem+json": Schemas["Problem"] }
                429: { "application/problem+json": Schemas["Problem"] }
                500: { "application/problem+json": Schemas["Problem"] }
            }
        }
        "GET /api/v2/orders": {
            requestBody: never
            queryParameters: { "cursor"?: string; "limit"?: number }
            responses: {
                200: { "application/json": Schemas["OrderPage"] }
                400: { "application/problem+json": Schemas["Problem"] }
                401: { "application/problem+json": Schemas["Problem"] }
                404: { "application/problem+json": Schemas["Problem"] }
                422: { "application/problem+json": Schemas["Problem"] }
                428: { "application/problem+json": Schemas["Problem"] }
                429: { "application/problem+json": Schemas["Problem"] }
                500: { "application/problem+json": Schemas["Problem"] }
            }
        }
        "POST /api/v2/orders": {
            requestBody: { "application/json": { "items": Array<{ "productId": number; "variantId"?: string | null; "quantity"?: number }>; "addressId"?: number; "address"?: Schemas["AddressInput"]; "shippingMethod": "standard" | "express" | "next-day" | "international"; "promoCode"?: string | null; "paymentToken"?: string | null } }
            headerParameters: { "Idempotency-Key": string }
            responses: {
                201: { "application/json": Schemas["OrderV2"] }
                400: { "application/problem+json": Schemas["Problem"] }
                401: { "application/problem+json": Schemas["Problem"] }
                404: { "application/problem+json": Schemas["Problem"] }
                422: { "application/problem+json": Schemas["Problem"] }
                428: { "application/problem+json": Schemas["Problem"] }
                429: { "application/problem+json": Schemas["Problem"] }
                500: { "application/problem+json": Schemas["Problem"] }
            }
        }
        "GET /api/v2/orders/{id}": {
            requestBody: never
            pathParameters: { "id": string }
            responses: {
                200: { "application/json": Schemas["OrderV2"] }
                400: { "application/problem+json": Schemas["Problem"] }
                401: { "application/problem+json": Schemas["Problem"] }
                404: { "application/problem+json": Schemas["Problem"] }
                422: { "application/problem+json": Schemas["Problem"] }
                428: { "application/problem+json": Schemas["Problem"] }
                429: { "application/problem+json": Schemas["Problem"] }
                500: { "application/problem+json": Schemas["Problem"] }
            }
        }
        "POST /api/v2/orders/{id}/cancel": {
            requestBody: { "application/json": { "reason": "changed_mind" | "found_cheaper" | "ordered_by_mistake" | "delivery_too_slow" | "other"; "comment"?: string } }
            pathParameters: { "id": string }
            responses: {
                200: { "application/json": Schemas["OrderV2"] }
                400: { "application/problem+json": Schemas["Problem"] }
                401: { "application/problem+json": Schemas["Problem"] }
                404: { "application/problem+json": Schemas["Problem"] }
                422: { "application/problem+json": Schemas["Problem"] }
                428: { "application/problem+json": Schemas["Problem"] }
                429: { "application/problem+json": Schemas["Problem"] }
                500: { "application/problem+json": Schemas["Problem"] }
            }
        }
        "POST /api/v2/orders/{id}/pay": {
            requestBody: { "application/json": { "paymentToken": string } }
            pathParameters: { "id": string }
            responses: {
                200: { "application/json": Schemas["OrderV2"] }
                400: { "application/problem+json": Schemas["Problem"] }
                401: { "application/problem+json": Schemas["Problem"] }
                404: { "application/problem+json": Schemas["Problem"] }
                422: { "application/problem+json": Schemas["Problem"] }
                428: { "application/problem+json": Schemas["Problem"] }
                429: { "application/problem+json": Schemas["Problem"] }
                500: { "application/problem+json": Schemas["Problem"] }
            }
        }
    }

    export type Request<Operation extends keyof Operations> = Operations[Operation]["requestBody"]
    export type Response<Operation extends keyof Operations, Status extends keyof Operations[Operation]["responses"]> =
        Operations[Operation]["responses"][Status]
}

export namespace TestSupport {
    export interface Schemas {
        "Error": { "error": string; "code"?: string; "requestId"?: string; "fields"?: Record<string, string>; "details"?: unknown; "rules"?: Array<string>; "retryAfterSeconds"?: number; "from"?: string; "to"?: string; "allowed"?: Array<string> }
        "ValidationError": (Schemas["Error"]) & (unknown)
        "User": { "id": number; "email": string; "name": string; "firstName": string; "lastName": string; "role": "customer" | "admin"; "status": "active" | "locked" | "disabled" | "unverified"; "phone"?: string | null; "avatarUrl"?: string | null; "emailVerified": boolean; "createdAt": string }
        "OrderAddress": { "fullName": string; "line1": string; "line2"?: string; "city": string; "postalCode": string; "country": string; "phone"?: string }
        "OrderLine": { "lineId": string; "productId": number; "variantId": string | null; "sku": string | null; "name": string; "variant": string | null; "unitPrice": number; "quantity": number; "lineTotal": number; "returnedQuantity": number }
        "Payment": { "id": number; "status": "AUTHORISED" | "REFUNDED" | "PARTIALLY_REFUNDED"; "brand": string | null; "last4": string; "amount": number; "refunded": number }
        "ReturnItem": { "lineId": string; "quantity": number }
        "Return": { "id": number; "items": Array<Schemas["ReturnItem"]>; "reason": string; "comment": string | null; "status": "REQUESTED" | "APPROVED" | "REJECTED"; "refund": number; "rejectReason"?: string | null; "requestedAt": string; "decidedAt": string | null }
        "Order": { "id": number; "number": string; "userId": number; "status": "PLACED" | "PAID" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURN_REQUESTED" | "RETURNED"; "statusLabel": string; "source": "store" | "api"; "createdAt": string; "items": Array<Schemas["OrderLine"]>; "itemCount": number; "subtotal": number; "discount": number; "promoCode": string | null; "shippingMethod": string | null; "shipping": number; "taxRate": number | null; "tax": number; "total": number; "currency": "EUR"; "shippingAddress": Schemas["OrderAddress"]; "payment": (Schemas["Payment"]) | null; "trackingNumber": string | null; "deliveredAt": string | null; "cancelReason": string | null; "cancelComment": string | null; "returns": Array<Schemas["Return"]>; "history": Array<{ "status": "PLACED" | "PAID" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURN_REQUESTED" | "RETURNED"; "at": string; "by": "customer" | "admin" | "system" }>; "allowedActions": Array<"pay" | "cancel" | "return">; "invoiceAvailable": boolean; "returnWindowEndsAt": string | null }
        "EmailSummary": { "id": number; "to": string; "subject": string; "type": string; "createdAt": string; "read": boolean }
        "Email": (Schemas["EmailSummary"]) & ({ "from": string; "text": string; "html": string; "links": Array<string>; "headers"?: Record<string, string>; "messageId"?: string })
        "Flags": unknown
        "FlagsResponse": { "flags": Schemas["Flags"]; "defaults": Schemas["Flags"] }
        "Clock": { "mode": "system" | "frozen" | "offset"; "now": string; "offsetMs"?: number; "scope"?: "global" | "namespace" }
        "Bug": { "id": string; "title": string; "area": string; "component"?: string; "severity"?: "critical" | "major" | "minor"; "enabled": boolean; "description": string; "detectedBy": string }
        "LatencyRule": { "id": string; "method": string; "path": string; "ms": number; "times": number | null }
        "FaultRule": { "id": string; "method": string; "path": string; "action": "respond" | "close" | "hang" | "delay-then-respond"; "status": number; "count": number; "remaining": number | null; "body"?: unknown; "headers": Record<string, string>; "hangMs": number; "delayMs": number }
        "Echo": { "method": string; "path": string; "query": Record<string, string>; "headers": Record<string, string>; "cookies": Record<string, string>; "body": unknown }
        "Sms": { "id": number; "to": string; "text": string; "type": string; "createdAt": string }
        "PagedEmails": { "items": Array<Schemas["EmailSummary"]>; "total": number; "limit": number; "offset": number }
    }

    export interface Operations {
        "GET /version": {
            requestBody: never
            responses: {
                200: { "application/json": { "name": string; "version": string; "node": string; "startedAt": string; "scenario": string; "seed": number; "flags": Schemas["Flags"]; "bugs": Array<string>; "clock": Schemas["Clock"]; "partnerOrigin": string | null; "mailOrigin": string | null; "namespace"?: string | null } }
            }
        }
        "POST /test/reset": {
            requestBody?: { "application/json": { "scenario"?: string; "scenarios"?: Array<string>; "keep"?: Array<"flags" | "bugs" | "clock" | "latency" | "faults"> } }
            responses: {
                204: void
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/scenarios": {
            requestBody: never
            responses: {
                200: { "application/json": Array<{ "name": string; "description": string }> }
            }
        }
        "GET /test/state": {
            requestBody: never
            responses: {
                200: { "application/json": { "scenario": Array<string>; "counts": Record<string, number>; "nextId": number; "seed": { "day": string; "shiftDays": number }; "flags": Schemas["Flags"]; "bugs": Array<string>; "clock": Schemas["Clock"]; "latency": Array<Schemas["LatencyRule"]>; "faults": Array<Schemas["FaultRule"]>; "sessions": number; "namespaces"?: number; "namespace"?: unknown } }
            }
        }
        "GET /test/latency": {
            requestBody: never
            responses: {
                200: { "application/json": Array<Schemas["LatencyRule"]> }
            }
        }
        "POST /test/latency": {
            requestBody: { "application/json": { "method"?: string; "path": string; "ms": number; "times"?: number | null } }
            responses: {
                201: { "application/json": Schemas["LatencyRule"] }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "DELETE /test/latency": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
            }
        }
        "DELETE /test/latency/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": string }
            responses: {
                204: void
                404: { "application/json": Schemas["Error"] }
            }
        }
        "GET /test/faults": {
            requestBody: never
            responses: {
                200: { "application/json": Array<Schemas["FaultRule"]> }
            }
        }
        "POST /test/faults": {
            requestBody: { "application/json": { "method"?: string; "path": string; "action"?: "respond" | "close" | "hang" | "delay-then-respond"; "status"?: number; "count"?: number; "body"?: unknown; "headers"?: Record<string, string>; "hangMs"?: number; "delayMs"?: number } }
            responses: {
                201: { "application/json": Schemas["FaultRule"] }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "DELETE /test/faults": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
            }
        }
        "DELETE /test/faults/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": string }
            responses: {
                204: void
                404: { "application/json": Schemas["Error"] }
            }
        }
        "GET /test/clock": {
            requestBody: never
            responses: {
                200: { "application/json": Schemas["Clock"] }
            }
        }
        "POST /test/clock": {
            requestBody: { "application/json": { "freeze"?: string; "set"?: string; "advance"?: string | number; "mode"?: "system" } }
            responses: {
                200: { "application/json": Schemas["Clock"] }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "DELETE /test/clock": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": Schemas["Clock"] }
            }
        }
        "GET /test/flags": {
            requestBody: never
            responses: {
                200: { "application/json": Schemas["FlagsResponse"] }
            }
        }
        "PATCH /test/flags": {
            requestBody: { "application/json": Schemas["Flags"] }
            responses: {
                200: { "application/json": Schemas["FlagsResponse"] }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/flags/catalogue": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "PUT /test/flags/{name}": {
            requestBody: { "application/json": { "value": unknown } }
            pathParameters: { "name": string }
            responses: {
                200: { "application/json": Schemas["FlagsResponse"] }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "PUT /test/flags/{name}/users/{userId}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "name": string; "userId": string }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "DELETE /test/flags/{name}/users/{userId}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "name": string; "userId": string }
            responses: {
                204: void
                404: { "application/json": Schemas["Error"] }
            }
        }
        "POST /test/flags/cookie": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/bugs": {
            requestBody: never
            responses: {
                200: { "application/json": Array<Schemas["Bug"]> }
            }
        }
        "PATCH /test/bugs": {
            requestBody: { "application/json": Record<string, boolean> }
            responses: {
                200: { "application/json": Array<Schemas["Bug"]> }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "DELETE /test/bugs": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": Array<Schemas["Bug"]> }
            }
        }
        "PUT /test/bugs/{id}": {
            requestBody: { "application/json": { "enabled": boolean } }
            pathParameters: { "id": string }
            responses: {
                200: { "application/json": Schemas["Bug"] }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/emails": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number; "to"?: string; "type"?: string }
            responses: {
                200: { "application/json": Schemas["PagedEmails"] }
                400: { "application/json": Schemas["ValidationError"] }
            }
        }
        "DELETE /test/emails": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
            }
        }
        "GET /test/emails/latest": {
            requestBody: never
            queryParameters: { "to": string; "type"?: string }
            responses: {
                200: { "application/json": Schemas["Email"] }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
            }
        }
        "GET /test/emails/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["Email"] }
                404: { "application/json": Schemas["Error"] }
            }
        }
        "GET /test/emails/{id}/html": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "text/html": string }
                404: { "application/json": Schemas["Error"] }
            }
        }
        "GET /test/mailbox": {
            requestBody: never
            queryParameters: { "limit"?: number; "offset"?: number; "to"?: string; "type"?: string }
            responses: {
                200: { "application/json": Schemas["PagedEmails"] }
                400: { "application/json": Schemas["ValidationError"] }
            }
        }
        "DELETE /test/mailbox": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
            }
        }
        "GET /test/mailbox/latest": {
            requestBody: never
            queryParameters: { "to": string; "type"?: string }
            responses: {
                200: { "application/json": Schemas["Email"] }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
            }
        }
        "GET /test/mailbox/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": Schemas["Email"] }
                404: { "application/json": Schemas["Error"] }
            }
        }
        "GET /test/mailbox/{id}/html": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "text/html": string }
                404: { "application/json": Schemas["Error"] }
            }
        }
        "POST /test/users/{id}/unlock": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                404: { "application/json": Schemas["Error"] }
            }
        }
        "GET /test/challenge-bypass": {
            requestBody: never
            responses: {
                200: { "application/json": { "name": "sl_challenge_bypass"; "value": string; "path"?: string; "hint"?: string } }
            }
        }
        "POST /test/challenge-bypass": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": { "name": "sl_challenge_bypass"; "value": string; "path"?: string; "hint"?: string } }
            }
        }
        "GET /test/weaknesses": {
            requestBody: never
            responses: {
                200: { "application/json": Array<{ "id": string; "title": string; "owasp": string; "cwe": string; "paths": Array<string>; "vulnerable": string; "hardened": string; "bug": string | null; "enabled": boolean }> }
            }
        }
        "POST /test/sessions/expire": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
            }
        }
        "GET /test/openapi.json": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "GET /test/echo": {
            requestBody: never
            responses: {
                200: { "application/json": Schemas["Echo"] }
            }
        }
        "POST /test/echo": {
            requestBody?: { "application/json": unknown; "text/plain": unknown; "application/x-www-form-urlencoded": unknown }
            responses: {
                200: { "application/json": Schemas["Echo"] }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "PUT /test/echo": {
            requestBody?: { "application/json": unknown }
            responses: {
                200: { "application/json": Schemas["Echo"] }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "PATCH /test/echo": {
            requestBody?: { "application/json": unknown }
            responses: {
                200: { "application/json": Schemas["Echo"] }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "DELETE /test/echo": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": Schemas["Echo"] }
            }
        }
        "POST /test/namespaces": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/namespaces": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "GET /test/namespaces/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                404: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /test/namespaces/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                404: { "application/json": Schemas["Error"] }
            }
        }
        "POST /test/namespaces/{id}/cookie": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "POST /test/users": {
            requestBody: { "application/json": unknown }
            responses: {
                201: { "application/json": (Schemas["User"]) & (unknown) }
                400: { "application/json": Schemas["ValidationError"] }
                409: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/users": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "GET /test/users/{id}": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                404: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /test/users/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                404: { "application/json": Schemas["Error"] }
            }
        }
        "POST /test/sessions": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "DELETE /test/sessions/{sid}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "sid": string }
            responses: {
                204: void
                404: { "application/json": Schemas["Error"] }
            }
        }
        "POST /test/carts": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "DELETE /test/carts/{sid}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "sid": string }
            responses: {
                204: void
                404: { "application/json": Schemas["Error"] }
            }
        }
        "POST /test/products": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "DELETE /test/products/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                404: { "application/json": Schemas["Error"] }
            }
        }
        "POST /test/orders": {
            requestBody: { "application/json": { "userId": number; "status": "PLACED" | "PAID" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "RETURN_REQUESTED" | "RETURNED"; "items": Array<{ "productId": number; "variantId"?: string; "quantity"?: number }>; "country"?: string; "shippingMethod"?: string; "promoCode"?: string; "createdAt"?: string } }
            responses: {
                201: { "application/json": Schemas["Order"] }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/orders": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "DELETE /test/orders/{id}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                204: void
                404: { "application/json": Schemas["Error"] }
            }
        }
        "GET /test/logs": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "GET /test/logs/stream": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "GET /test/client-errors": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "DELETE /test/client-errors": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
            }
        }
        "GET /test/events": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "DELETE /test/events": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
            }
        }
        "GET /test/experiments": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "PUT /test/experiments/{key}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "key": string }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "POST /test/webhook-sink/{name}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "name": string }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/webhook-sink/{name}": {
            requestBody: never
            pathParameters: { "name": string }
            responses: {
                200: { "application/json": unknown }
                404: { "application/json": Schemas["Error"] }
            }
        }
        "DELETE /test/webhook-sink/{name}": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "name": string }
            responses: {
                204: void
                404: { "application/json": Schemas["Error"] }
            }
        }
        "PUT /test/webhook-sink/{name}/behaviour": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "name": string }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/payments/provider": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "POST /test/payments/{id}/settle": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/provider-states": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "POST /test/provider-states": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/data/export.ndjson": {
            requestBody: never
            responses: {
                200: { "application/x-ndjson": Uint8Array }
            }
        }
        "GET /test/data/export.sqlite": {
            requestBody: never
            responses: {
                200: { "application/vnd.sqlite3": Uint8Array }
            }
        }
        "GET /test/data": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "GET /test/data/{collection}": {
            requestBody: never
            pathParameters: { "collection": string }
            responses: {
                200: { "application/json": unknown }
                404: { "application/json": Schemas["Error"] }
            }
        }
        "GET /test/perf/reset-counters": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "POST /test/perf/reset-counters": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                200: { "application/json": unknown }
                400: { "application/json": Schemas["ValidationError"] }
                422: { "application/json": Schemas["ValidationError"] }
            }
        }
        "GET /test/users/{id}/totp": {
            requestBody: never
            pathParameters: { "id": number }
            responses: {
                200: { "application/json": unknown }
                404: { "application/json": Schemas["Error"] }
            }
        }
        "GET /test/sms": {
            requestBody: never
            responses: {
                200: { "application/json": unknown }
            }
        }
        "DELETE /test/sms": {
            /** No schema published; verify whether this operation accepts a body. */
            requestBody: unknown
            responses: {
                204: void
            }
        }
        "GET /test/sms/latest": {
            requestBody: never
            queryParameters: { "to": string }
            responses: {
                200: { "application/json": Schemas["Sms"] }
                400: { "application/json": Schemas["ValidationError"] }
                404: { "application/json": Schemas["Error"] }
            }
        }
    }

    export type Request<Operation extends keyof Operations> = Operations[Operation]["requestBody"]
    export type Response<Operation extends keyof Operations, Status extends keyof Operations[Operation]["responses"]> =
        Operations[Operation]["responses"][Status]
}
