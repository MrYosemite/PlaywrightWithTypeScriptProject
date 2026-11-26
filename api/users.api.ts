import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses, QueryParams } from './generated/api-types'
import type { PublicV1 } from './generated/shoplab-api-types'
import type { UploadFile } from './upload-file'

const USERS_ME_PATH = '/api/users/me'
const USERS_ME_PASSWORD_PATH = '/api/users/me/password'
const USERS_ME_SESSIONS_PATH = '/api/users/me/sessions'
const USERS_ME_SESSIONS_ID_PATH = '/api/users/me/sessions/{id}'
const USERS_ID_AVATAR_PATH = '/api/users/{id}/avatar'
const USERS_ME_ADDRESSES_PATH = '/api/users/me/addresses'
const USERS_ME_WISHLIST_PATH = '/api/users/me/wishlist'
const USERS_ME_WISHLIST_PRODUCTID_PATH = '/api/users/me/wishlist/{productId}'
const USERS_ME_AVATAR_PATH = '/api/users/me/avatar'
const USERS_ME_ADDRESSES_ID_PATH = '/api/users/me/addresses/{id}'
const USERS_ME_MFA_PATH = '/api/users/me/mfa'
const USERS_ME_MFA_TOTP_PATH = '/api/users/me/mfa/totp'
const USERS_ME_MFA_QR_SVG_PATH = '/api/users/me/mfa/qr.svg'
const USERS_ME_MFA_TOTP_CONFIRM_PATH = '/api/users/me/mfa/totp/confirm'
const USERS_ME_MFA_SMS_PATH = '/api/users/me/mfa/sms'
const USERS_ME_MFA_SMS_CONFIRM_PATH = '/api/users/me/mfa/sms/confirm'
const USERS_ME_MFA_RECOVERY_CODES_PATH = '/api/users/me/mfa/recovery-codes'
const USERS_ME_NOTIFICATIONS_PATH = '/api/users/me/notifications'
const USERS_ME_EMAIL_PATH = '/api/users/me/email'
const USERS_ME_EMAIL_CONFIRM_PATH = '/api/users/me/email/confirm'
const USERS_ME_CARDS_PATH = '/api/users/me/cards'
const USERS_ME_CARDS_ID_DEFAULT_PATH = '/api/users/me/cards/{id}/default'
const USERS_ME_CARDS_ID_PATH = '/api/users/me/cards/{id}'
const USERS_ME_DATA_EXPORT_PATH = '/api/users/me/data-export'
const USERS_ME_DATA_EXPORT_JOBID_PATH = '/api/users/me/data-export/{jobId}'
const USERS_ME_DELETION_PATH = '/api/users/me/deletion'
const USERS_ME_EVENTS_PATH = '/api/users/me/events'
const ME_PATH = '/api/me'
const ME_AVATAR_PATH = '/api/me/avatar'
const ME_SESSIONS_PATH = '/api/me/sessions'
const ME_NOTIFICATION_TOPICS_PATH = '/api/me/notification-topics'
const WISHLIST_BOARDS_PATH = '/api/wishlist/boards'
const WISHLIST_BOARDS_ID_PATH = '/api/wishlist/boards/{id}'
const WISHLIST_BOARDS_ID_ITEMS_PATH = '/api/wishlist/boards/{id}/items'
const WISHLIST_BOARDS_ID_ITEMS_PRODUCTID_PATH = '/api/wishlist/boards/{id}/items/{productId}'
const ACCOUNT_EXPORT_PATH = '/api/account/export'
const ACCOUNT_EXPORT_ID_PATH = '/api/account/export/{id}'
const ACCOUNT_EXPORT_ID_DOWNLOAD_PATH = '/api/account/export/{id}/download'
const ACCOUNT_CLEAR_SITE_DATA_PATH = '/api/account/clear-site-data'

type AccountProfile = PublicV1.Schemas["User"] & { displayName: string; timeZone?: string; marketingOptIn: boolean; twoStep: "totp" | "sms" | null }
type MfaSettings = {
    enabled: boolean
    method: "totp" | "sms" | null
    phone: string | null
    recoveryCodesLeft: number
    enrolledAt: string | null
    pending: "totp" | "sms" | null
}
type SavedCard = {
    id: string
    brand: string
    last4: string
    expMonth: number
    expYear: number
    name: string
    isDefault: boolean
    createdAt: string
}
type Notifications = { email: boolean; sms: boolean; newsletter: boolean; newsletterStatus: "none" | "pending" | "subscribed" }
type AccountExport = { id: string; status: "running" | "succeeded"; progress: number; download: string | null; bytes: number | null }


type GetProfileOperation = `GET ${typeof USERS_ME_PATH}`
export type GetProfileResponses = JsonResponses<'v1', GetProfileOperation>

type UpdateProfileOperation = `PATCH ${typeof USERS_ME_PATH}`
export type UpdateProfileBody = JsonRequest<'v1', UpdateProfileOperation>
export type UpdateProfileResponses = JsonResponses<'v1', UpdateProfileOperation>

type DeactivateAccountOperation = `DELETE ${typeof USERS_ME_PATH}`
export type DeactivateAccountBody = JsonRequest<'v1', DeactivateAccountOperation>
export type DeactivateAccountResponses = JsonResponses<'v1', DeactivateAccountOperation>

type ChangePasswordOperation = `POST ${typeof USERS_ME_PASSWORD_PATH}`
export type ChangePasswordBody = JsonRequest<'v1', ChangePasswordOperation>
export type ChangePasswordResponses = JsonResponses<'v1', ChangePasswordOperation>

type ListSessionsOperation = `GET ${typeof USERS_ME_SESSIONS_PATH}`
export type ListSessionsParams = QueryParams<'v1', ListSessionsOperation>
export type ListSessionsResponses = JsonResponses<'v1', ListSessionsOperation>

type RevokeSessionOperation = `DELETE ${typeof USERS_ME_SESSIONS_ID_PATH}`
export type RevokeSessionResponses = JsonResponses<'v1', RevokeSessionOperation>

type GetAvatarOperation = `GET ${typeof USERS_ID_AVATAR_PATH}`
export type GetAvatarResponses = JsonResponses<'v1', GetAvatarOperation>

type ListAddressesOperation = `GET ${typeof USERS_ME_ADDRESSES_PATH}`
export type ListAddressesParams = QueryParams<'v1', ListAddressesOperation>
export type ListAddressesResponses = JsonResponses<'v1', ListAddressesOperation>

type AddAddressOperation = `POST ${typeof USERS_ME_ADDRESSES_PATH}`
export type AddAddressBody = JsonRequest<'v1', AddAddressOperation>
export type AddAddressResponses = JsonResponses<'v1', AddAddressOperation>

type GetWishlistOperation = `GET ${typeof USERS_ME_WISHLIST_PATH}`
export type GetWishlistParams = QueryParams<'v1', GetWishlistOperation>
export type GetWishlistResponses = JsonResponses<'v1', GetWishlistOperation>

type AddWishlistItemOperation = `PUT ${typeof USERS_ME_WISHLIST_PRODUCTID_PATH}`
export type AddWishlistItemBody = JsonRequest<'v1', AddWishlistItemOperation>
export type AddWishlistItemResponses = JsonResponses<'v1', AddWishlistItemOperation>

type RemoveWishlistItemOperation = `DELETE ${typeof USERS_ME_WISHLIST_PRODUCTID_PATH}`
export type RemoveWishlistItemResponses = JsonResponses<'v1', RemoveWishlistItemOperation>

type UploadAvatarOperation = `PUT ${typeof USERS_ME_AVATAR_PATH}`
export type UploadAvatarUpload = { avatar: UploadFile }
export type UploadAvatarResponses = JsonResponses<'v1', UploadAvatarOperation>

type DeleteAvatarOperation = `DELETE ${typeof USERS_ME_AVATAR_PATH}`
export type DeleteAvatarResponses = JsonResponses<'v1', DeleteAvatarOperation>

type UpdateAddressOperation = `PUT ${typeof USERS_ME_ADDRESSES_ID_PATH}`
export type UpdateAddressBody = JsonRequest<'v1', UpdateAddressOperation>
export type UpdateAddressResponses = JsonResponses<'v1', UpdateAddressOperation>

type DeleteAddressOperation = `DELETE ${typeof USERS_ME_ADDRESSES_ID_PATH}`
export type DeleteAddressResponses = JsonResponses<'v1', DeleteAddressOperation>

type GetMfaOperation = `GET ${typeof USERS_ME_MFA_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetMfaResponses = Omit<JsonResponses<'v1', GetMfaOperation>, 200> & { 200: MfaSettings }

type DisableMfaOperation = `DELETE ${typeof USERS_ME_MFA_PATH}`
export type DisableMfaBody = JsonRequest<'v1', DisableMfaOperation>
export type DisableMfaResponses = JsonResponses<'v1', DisableMfaOperation>

type StartTotpOperation = `POST ${typeof USERS_ME_MFA_TOTP_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type StartTotpResponses = Omit<JsonResponses<'v1', StartTotpOperation>, 200> & { 201: { method: "totp"; secret: string; otpauthUrl: string; qrCodeUrl: string } }

type GetTotpQrOperation = `GET ${typeof USERS_ME_MFA_QR_SVG_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetTotpQrResponses = Omit<JsonResponses<'v1', GetTotpQrOperation>, 200> & { 200: never }

type ConfirmTotpOperation = `POST ${typeof USERS_ME_MFA_TOTP_CONFIRM_PATH}`
export type ConfirmTotpBody = JsonRequest<'v1', ConfirmTotpOperation>
// Response verified against the ShopLab handler and its serializer.
export type ConfirmTotpResponses = Omit<JsonResponses<'v1', ConfirmTotpOperation>, 200> & { 200: MfaSettings & { recoveryCodes: string[] } }

type StartSmsMfaOperation = `POST ${typeof USERS_ME_MFA_SMS_PATH}`
export type StartSmsMfaBody = JsonRequest<'v1', StartSmsMfaOperation>
// Response verified against the ShopLab handler and its serializer.
export type StartSmsMfaResponses = Omit<JsonResponses<'v1', StartSmsMfaOperation>, 200> & { 201: { method: "sms"; phone: string; sent: true } }

type ConfirmSmsMfaOperation = `POST ${typeof USERS_ME_MFA_SMS_CONFIRM_PATH}`
export type ConfirmSmsMfaBody = JsonRequest<'v1', ConfirmSmsMfaOperation>
// Response verified against the ShopLab handler and its serializer.
export type ConfirmSmsMfaResponses = Omit<JsonResponses<'v1', ConfirmSmsMfaOperation>, 200> & { 200: ConfirmTotpResponses[200] }

type RegenerateRecoveryCodesOperation = `POST ${typeof USERS_ME_MFA_RECOVERY_CODES_PATH}`
export type RegenerateRecoveryCodesBody = JsonRequest<'v1', RegenerateRecoveryCodesOperation>
// Response verified against the ShopLab handler and its serializer.
export type RegenerateRecoveryCodesResponses = Omit<JsonResponses<'v1', RegenerateRecoveryCodesOperation>, 200> & { 200: ConfirmTotpResponses[200] }

type GetNotificationsOperation = `GET ${typeof USERS_ME_NOTIFICATIONS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetNotificationsResponses = Omit<JsonResponses<'v1', GetNotificationsOperation>, 200> & { 200: Notifications }

type UpdateNotificationsOperation = `PUT ${typeof USERS_ME_NOTIFICATIONS_PATH}`
export type UpdateNotificationsBody = JsonRequest<'v1', UpdateNotificationsOperation>
// Response verified against the ShopLab handler and its serializer.
export type UpdateNotificationsResponses = Omit<JsonResponses<'v1', UpdateNotificationsOperation>, 200> & { 200: Notifications }

type RequestEmailChangeOperation = `POST ${typeof USERS_ME_EMAIL_PATH}`
export type RequestEmailChangeBody = JsonRequest<'v1', RequestEmailChangeOperation>
export type RequestEmailChangeResponses = JsonResponses<'v1', RequestEmailChangeOperation>

type ConfirmEmailChangeOperation = `POST ${typeof USERS_ME_EMAIL_CONFIRM_PATH}`
export type ConfirmEmailChangeBody = JsonRequest<'v1', ConfirmEmailChangeOperation>
export type ConfirmEmailChangeResponses = JsonResponses<'v1', ConfirmEmailChangeOperation>

type ListCardsOperation = `GET ${typeof USERS_ME_CARDS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListCardsResponses = Omit<JsonResponses<'v1', ListCardsOperation>, 200> & { 200: SavedCard[] }

type AddCardOperation = `POST ${typeof USERS_ME_CARDS_PATH}`
// Request fields come from the ShopLab handler.
export type AddCardBody = { number: string; expMonth: number | string; expYear: number | string; cvc: string; name?: string }
// Response verified against the ShopLab handler and its serializer.
export type AddCardResponses = Omit<JsonResponses<'v1', AddCardOperation>, 200> & { 201: SavedCard }

type SetDefaultCardOperation = `PUT ${typeof USERS_ME_CARDS_ID_DEFAULT_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type SetDefaultCardResponses = Omit<JsonResponses<'v1', SetDefaultCardOperation>, 200> & { 200: SavedCard }

type DeleteCardOperation = `DELETE ${typeof USERS_ME_CARDS_ID_PATH}`
export type DeleteCardResponses = JsonResponses<'v1', DeleteCardOperation>

type RequestDataExportOperation = `POST ${typeof USERS_ME_DATA_EXPORT_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type RequestDataExportResponses = Omit<JsonResponses<'v1', RequestDataExportOperation>, 200 | 202> & { 200: { id: string; status: "succeeded"; download: string }; 202: { id: string; status: string; poll: string } }

type GetDataExportOperation = `GET ${typeof USERS_ME_DATA_EXPORT_JOBID_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetDataExportResponses = Omit<JsonResponses<'v1', GetDataExportOperation>, 200> & { 200: never }

type DeleteAccountOperation = `POST ${typeof USERS_ME_DELETION_PATH}`
export type DeleteAccountBody = JsonRequest<'v1', DeleteAccountOperation>
export type DeleteAccountResponses = JsonResponses<'v1', DeleteAccountOperation>

type CancelAccountDeletionOperation = `DELETE ${typeof USERS_ME_DELETION_PATH}`
export type CancelAccountDeletionResponses = JsonResponses<'v1', CancelAccountDeletionOperation>

type ListRecordedEventsOperation = `GET ${typeof USERS_ME_EVENTS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListRecordedEventsResponses = Omit<JsonResponses<'v1', ListRecordedEventsOperation>, 200> & { 200: { id: number; name: string; props: Record<string, unknown>; anonId: string; userId: number; ts: string; requestId: string }[] }

type PreflightAccountProfileOperation = `OPTIONS ${typeof ME_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type PreflightAccountProfileResponses = Omit<JsonResponses<'v1', PreflightAccountProfileOperation>, 200> & { 204: never }

type GetAccountProfileOperation = `GET ${typeof ME_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetAccountProfileResponses = Omit<JsonResponses<'v1', GetAccountProfileOperation>, 200> & { 200: AccountProfile }

type UpdateAccountProfileOperation = `PATCH ${typeof ME_PATH}`
export type UpdateAccountProfileBody = JsonRequest<'v1', UpdateAccountProfileOperation>
// Response verified against the ShopLab handler and its serializer.
export type UpdateAccountProfileResponses = Omit<JsonResponses<'v1', UpdateAccountProfileOperation>, 200> & { 200: AccountProfile }

type UploadAccountAvatarOperation = `POST ${typeof ME_AVATAR_PATH}`
export type UploadAccountAvatarUpload = { avatar: UploadFile }
// Response verified against the ShopLab handler and its serializer.
export type UploadAccountAvatarResponses = Omit<JsonResponses<'v1', UploadAccountAvatarOperation>, 200> & { 201: { avatarUrl: string; size: number; type: "image/png" | "image/jpeg" } }

type RevokeAllSessionsOperation = `DELETE ${typeof ME_SESSIONS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type RevokeAllSessionsResponses = Omit<JsonResponses<'v1', RevokeAllSessionsOperation>, 204> & { 200: { signedOut: number } }

type UpdateNotificationTopicsOperation = `PUT ${typeof ME_NOTIFICATION_TOPICS_PATH}`
// Request fields come from the ShopLab handler.
export type UpdateNotificationTopicsBody = Record<string, boolean>
// Response verified against the ShopLab handler and its serializer.
export type UpdateNotificationTopicsResponses = Omit<JsonResponses<'v1', UpdateNotificationTopicsOperation>, 200> & { 200: Record<string, boolean> }

type ListWishlistBoardsOperation = `GET ${typeof WISHLIST_BOARDS_PATH}`
export type ListWishlistBoardsResponses = JsonResponses<'v1', ListWishlistBoardsOperation>

type CreateWishlistBoardOperation = `POST ${typeof WISHLIST_BOARDS_PATH}`
export type CreateWishlistBoardBody = JsonRequest<'v1', CreateWishlistBoardOperation>
export type CreateWishlistBoardResponses = JsonResponses<'v1', CreateWishlistBoardOperation>

type RenameWishlistBoardOperation = `PATCH ${typeof WISHLIST_BOARDS_ID_PATH}`
export type RenameWishlistBoardBody = JsonRequest<'v1', RenameWishlistBoardOperation>
export type RenameWishlistBoardResponses = JsonResponses<'v1', RenameWishlistBoardOperation>

type DeleteWishlistBoardOperation = `DELETE ${typeof WISHLIST_BOARDS_ID_PATH}`
export type DeleteWishlistBoardResponses = JsonResponses<'v1', DeleteWishlistBoardOperation>

type ReplaceWishlistBoardItemsOperation = `PUT ${typeof WISHLIST_BOARDS_ID_ITEMS_PATH}`
export type ReplaceWishlistBoardItemsBody = JsonRequest<'v1', ReplaceWishlistBoardItemsOperation>
export type ReplaceWishlistBoardItemsResponses = JsonResponses<'v1', ReplaceWishlistBoardItemsOperation>

type AddWishlistBoardItemOperation = `POST ${typeof WISHLIST_BOARDS_ID_ITEMS_PATH}`
export type AddWishlistBoardItemBody = JsonRequest<'v1', AddWishlistBoardItemOperation>
export type AddWishlistBoardItemResponses = JsonResponses<'v1', AddWishlistBoardItemOperation>

type RemoveWishlistBoardItemOperation = `DELETE ${typeof WISHLIST_BOARDS_ID_ITEMS_PRODUCTID_PATH}`
export type RemoveWishlistBoardItemResponses = JsonResponses<'v1', RemoveWishlistBoardItemOperation>

type CreateAccountExportOperation = `POST ${typeof ACCOUNT_EXPORT_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type CreateAccountExportResponses = Omit<JsonResponses<'v1', CreateAccountExportOperation>, 200> & { 202: AccountExport }

type GetAccountExportOperation = `GET ${typeof ACCOUNT_EXPORT_ID_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetAccountExportResponses = Omit<JsonResponses<'v1', GetAccountExportOperation>, 200> & { 200: AccountExport }

type DownloadAccountExportOperation = `GET ${typeof ACCOUNT_EXPORT_ID_DOWNLOAD_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type DownloadAccountExportResponses = Omit<JsonResponses<'v1', DownloadAccountExportOperation>, 200> & { 200: never }

type ClearSiteDataOperation = `POST ${typeof ACCOUNT_CLEAR_SITE_DATA_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ClearSiteDataResponses = Omit<JsonResponses<'v1', ClearSiteDataOperation>, 200> & { 204: never }

export type DeleteAccountRequestBody = DeleteAccountBody
export type DeleteAccountResponseBody = DeleteAccountResponses[202]

export class UsersApi {
    constructor(private readonly request: APIRequestContext) {}

    getProfile(): Promise<APIResponse> {
        return this.request.get(USERS_ME_PATH)
    }

    updateProfile(body: UpdateProfileBody): Promise<APIResponse> {
        return this.request.patch(USERS_ME_PATH, { data: body })
    }

    deactivateAccount(body: DeactivateAccountBody): Promise<APIResponse> {
        return this.request.delete(USERS_ME_PATH, { data: body })
    }

    changePassword(body: ChangePasswordBody): Promise<APIResponse> {
        return this.request.post(USERS_ME_PASSWORD_PATH, { data: body })
    }

    listSessions(params?: ListSessionsParams): Promise<APIResponse> {
        return this.request.get(USERS_ME_SESSIONS_PATH, { params })
    }

    revokeSession(id: string): Promise<APIResponse> {
        return this.request.delete(USERS_ME_SESSIONS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getAvatar(id: number | string): Promise<APIResponse> {
        return this.request.get(USERS_ID_AVATAR_PATH.replace('{id}', encodeURIComponent(id)))
    }

    listAddresses(params?: ListAddressesParams): Promise<APIResponse> {
        return this.request.get(USERS_ME_ADDRESSES_PATH, { params })
    }

    addAddress(body: AddAddressBody): Promise<APIResponse> {
        return this.request.post(USERS_ME_ADDRESSES_PATH, { data: body })
    }

    getWishlist(params?: GetWishlistParams): Promise<APIResponse> {
        return this.request.get(USERS_ME_WISHLIST_PATH, { params })
    }

    addWishlistItem(productId: number | string, body: AddWishlistItemBody): Promise<APIResponse> {
        return this.request.put(USERS_ME_WISHLIST_PRODUCTID_PATH.replace('{productId}', encodeURIComponent(productId)), { data: body })
    }

    removeWishlistItem(productId: number | string): Promise<APIResponse> {
        return this.request.delete(USERS_ME_WISHLIST_PRODUCTID_PATH.replace('{productId}', encodeURIComponent(productId)))
    }

    uploadAvatar(upload: UploadAvatarUpload): Promise<APIResponse> {
        return this.request.put(USERS_ME_AVATAR_PATH, { multipart: upload })
    }

    deleteAvatar(): Promise<APIResponse> {
        return this.request.delete(USERS_ME_AVATAR_PATH)
    }

    updateAddress(id: number | string, body: UpdateAddressBody): Promise<APIResponse> {
        return this.request.put(USERS_ME_ADDRESSES_ID_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    deleteAddress(id: number | string): Promise<APIResponse> {
        return this.request.delete(USERS_ME_ADDRESSES_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getMfa(): Promise<APIResponse> {
        return this.request.get(USERS_ME_MFA_PATH)
    }

    disableMfa(body: DisableMfaBody): Promise<APIResponse> {
        return this.request.delete(USERS_ME_MFA_PATH, { data: body })
    }

    startTotp(): Promise<APIResponse> {
        return this.request.post(USERS_ME_MFA_TOTP_PATH)
    }

    getTotpQr(): Promise<APIResponse> {
        return this.request.get(USERS_ME_MFA_QR_SVG_PATH)
    }

    confirmTotp(body: ConfirmTotpBody): Promise<APIResponse> {
        return this.request.post(USERS_ME_MFA_TOTP_CONFIRM_PATH, { data: body })
    }

    startSmsMfa(body: StartSmsMfaBody): Promise<APIResponse> {
        return this.request.post(USERS_ME_MFA_SMS_PATH, { data: body })
    }

    confirmSmsMfa(body: ConfirmSmsMfaBody): Promise<APIResponse> {
        return this.request.post(USERS_ME_MFA_SMS_CONFIRM_PATH, { data: body })
    }

    regenerateRecoveryCodes(body: RegenerateRecoveryCodesBody): Promise<APIResponse> {
        return this.request.post(USERS_ME_MFA_RECOVERY_CODES_PATH, { data: body })
    }

    getNotifications(): Promise<APIResponse> {
        return this.request.get(USERS_ME_NOTIFICATIONS_PATH)
    }

    updateNotifications(body: UpdateNotificationsBody): Promise<APIResponse> {
        return this.request.put(USERS_ME_NOTIFICATIONS_PATH, { data: body })
    }

    requestEmailChange(body: RequestEmailChangeBody): Promise<APIResponse> {
        return this.request.post(USERS_ME_EMAIL_PATH, { data: body })
    }

    confirmEmailChange(body: ConfirmEmailChangeBody): Promise<APIResponse> {
        return this.request.post(USERS_ME_EMAIL_CONFIRM_PATH, { data: body })
    }

    listCards(): Promise<APIResponse> {
        return this.request.get(USERS_ME_CARDS_PATH)
    }

    addCard(body: AddCardBody): Promise<APIResponse> {
        return this.request.post(USERS_ME_CARDS_PATH, { data: body })
    }

    setDefaultCard(id: string): Promise<APIResponse> {
        return this.request.put(USERS_ME_CARDS_ID_DEFAULT_PATH.replace('{id}', encodeURIComponent(id)))
    }

    deleteCard(id: string): Promise<APIResponse> {
        return this.request.delete(USERS_ME_CARDS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    requestDataExport(waitSeconds?: number): Promise<APIResponse> {
        return this.request.post(USERS_ME_DATA_EXPORT_PATH, { headers: waitSeconds === undefined ? undefined : { Prefer: `wait=${waitSeconds}` } })
    }

    getDataExport(jobId: string): Promise<APIResponse> {
        return this.request.get(USERS_ME_DATA_EXPORT_JOBID_PATH.replace('{jobId}', encodeURIComponent(jobId)))
    }

    deleteAccount(body: DeleteAccountBody): Promise<APIResponse> {
        return this.request.post(USERS_ME_DELETION_PATH, { data: body })
    }

    cancelAccountDeletion(): Promise<APIResponse> {
        return this.request.delete(USERS_ME_DELETION_PATH)
    }

    listRecordedEvents(): Promise<APIResponse> {
        return this.request.get(USERS_ME_EVENTS_PATH)
    }

    preflightAccountProfile(headers: Record<string, string>): Promise<APIResponse> {
        return this.request.fetch(ME_PATH, { headers, method: 'OPTIONS' })
    }

    getAccountProfile(): Promise<APIResponse> {
        return this.request.get(ME_PATH)
    }

    updateAccountProfile(body: UpdateAccountProfileBody): Promise<APIResponse> {
        return this.request.patch(ME_PATH, { data: body })
    }

    uploadAccountAvatar(upload: UploadAccountAvatarUpload): Promise<APIResponse> {
        return this.request.post(ME_AVATAR_PATH, { multipart: upload })
    }

    revokeAllSessions(): Promise<APIResponse> {
        return this.request.delete(ME_SESSIONS_PATH)
    }

    updateNotificationTopics(body: UpdateNotificationTopicsBody): Promise<APIResponse> {
        return this.request.put(ME_NOTIFICATION_TOPICS_PATH, { data: body })
    }

    listWishlistBoards(): Promise<APIResponse> {
        return this.request.get(WISHLIST_BOARDS_PATH)
    }

    createWishlistBoard(body: CreateWishlistBoardBody): Promise<APIResponse> {
        return this.request.post(WISHLIST_BOARDS_PATH, { data: body })
    }

    renameWishlistBoard(id: number | string, body: RenameWishlistBoardBody): Promise<APIResponse> {
        return this.request.patch(WISHLIST_BOARDS_ID_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    deleteWishlistBoard(id: number | string): Promise<APIResponse> {
        return this.request.delete(WISHLIST_BOARDS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    replaceWishlistBoardItems(id: number | string, body: ReplaceWishlistBoardItemsBody): Promise<APIResponse> {
        return this.request.put(WISHLIST_BOARDS_ID_ITEMS_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    addWishlistBoardItem(id: number | string, body: AddWishlistBoardItemBody): Promise<APIResponse> {
        return this.request.post(WISHLIST_BOARDS_ID_ITEMS_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    removeWishlistBoardItem(id: number | string, productId: number | string): Promise<APIResponse> {
        return this.request.delete(WISHLIST_BOARDS_ID_ITEMS_PRODUCTID_PATH.replace('{id}', encodeURIComponent(id)).replace('{productId}', encodeURIComponent(productId)))
    }

    createAccountExport(): Promise<APIResponse> {
        return this.request.post(ACCOUNT_EXPORT_PATH)
    }

    getAccountExport(id: number | string): Promise<APIResponse> {
        return this.request.get(ACCOUNT_EXPORT_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    downloadAccountExport(id: number | string): Promise<APIResponse> {
        return this.request.get(ACCOUNT_EXPORT_ID_DOWNLOAD_PATH.replace('{id}', encodeURIComponent(id)))
    }

    clearSiteData(): Promise<APIResponse> {
        return this.request.post(ACCOUNT_CLEAR_SITE_DATA_PATH)
    }
}
