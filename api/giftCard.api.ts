import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses } from './generated/api-types'

const GIFT_CARDS_BALANCE_PATH = '/api/gift-cards/balance'
const GIFT_CARDS_PURCHASES_PATH = '/api/gift-cards/purchases'

type CheckBalanceOperation = `POST ${typeof GIFT_CARDS_BALANCE_PATH}`
export type CheckBalanceBody = JsonRequest<'v1', CheckBalanceOperation>
export type CheckBalanceResponses = JsonResponses<'v1', CheckBalanceOperation>

type PurchaseGiftCardOperation = `POST ${typeof GIFT_CARDS_PURCHASES_PATH}`
export type PurchaseGiftCardBody = JsonRequest<'v1', PurchaseGiftCardOperation>
export type PurchaseGiftCardResponses = JsonResponses<'v1', PurchaseGiftCardOperation>

export type PurchaseGiftCardRequestBody = PurchaseGiftCardBody

export class GiftCardApi {
    constructor(private readonly request: APIRequestContext) {}

    checkBalance(body: CheckBalanceBody): Promise<APIResponse> {
        return this.request.post(GIFT_CARDS_BALANCE_PATH, { data: body })
    }

    purchaseGiftCard(body: PurchaseGiftCardBody): Promise<APIResponse> {
        return this.request.post(GIFT_CARDS_PURCHASES_PATH, { data: body })
    }
}
