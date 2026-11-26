import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses } from './generated/api-types'

const CHALLENGE_PATH = '/api/challenge'
const CHALLENGE_VERIFY_PATH = '/api/challenge/verify'

type CreateChallengeOperation = `POST ${typeof CHALLENGE_PATH}`
export type CreateChallengeBody = JsonRequest<'v1', CreateChallengeOperation>
export type CreateChallengeResponses = JsonResponses<'v1', CreateChallengeOperation>

type VerifyChallengeOperation = `POST ${typeof CHALLENGE_VERIFY_PATH}`
// Request fields come from the ShopLab handler.
export type VerifyChallengeBody = { selected: number[] }
// Response verified against the ShopLab handler and its serializer.
export type VerifyChallengeResponses = Omit<JsonResponses<'v1', VerifyChallengeOperation>, 200> & { 200: { token: string; verified: true; bypassed: boolean } }

export class ChallengeApi {
    constructor(private readonly request: APIRequestContext) {}

    createChallenge(body: CreateChallengeBody): Promise<APIResponse> {
        return this.request.post(CHALLENGE_PATH, { data: body })
    }

    verifyChallenge(body: VerifyChallengeBody): Promise<APIResponse> {
        return this.request.post(CHALLENGE_VERIFY_PATH, { data: body })
    }
}
