import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses, QueryParams } from './generated/api-types'

const ADMIN_USERS_PATH = '/api/admin/users'
const ADMIN_USERS_EXPORT_CSV_PATH = '/api/admin/users/export.csv'
const ADMIN_USERS_BULK_PATH = '/api/admin/users/bulk'
const ADMIN_USERS_ID_PATH = '/api/admin/users/{id}'
const ADMIN_USERS_ID_PASSWORD_RESET_PATH = '/api/admin/users/{id}/password-reset'
const ADMIN_PERMISSIONS_PATH = '/api/admin/permissions'
const ADMIN_TOKEN_PATH = '/api/admin/token'
const ADMIN_ME_PATH = '/api/admin/me'
const ADMIN_ROLES_ROLE_PATH = '/api/admin/roles/{role}'

type ListUsersOperation = `GET ${typeof ADMIN_USERS_PATH}`
export type ListUsersParams = QueryParams<'v1', ListUsersOperation>
export type ListUsersResponses = JsonResponses<'v1', ListUsersOperation>

type ExportUsersOperation = `GET ${typeof ADMIN_USERS_EXPORT_CSV_PATH}`
export type ExportUsersParams = QueryParams<'v1', ExportUsersOperation>
export type ExportUsersResponses = JsonResponses<'v1', ExportUsersOperation>

type BulkUpdateUsersOperation = `POST ${typeof ADMIN_USERS_BULK_PATH}`
export type BulkUpdateUsersBody = JsonRequest<'v1', BulkUpdateUsersOperation>
export type BulkUpdateUsersResponses = JsonResponses<'v1', BulkUpdateUsersOperation>

type GetUserOperation = `GET ${typeof ADMIN_USERS_ID_PATH}`
export type GetUserResponses = JsonResponses<'v1', GetUserOperation>

type UpdateUserOperation = `PATCH ${typeof ADMIN_USERS_ID_PATH}`
export type UpdateUserBody = JsonRequest<'v1', UpdateUserOperation>
export type UpdateUserResponses = JsonResponses<'v1', UpdateUserOperation>

type DeleteUserOperation = `DELETE ${typeof ADMIN_USERS_ID_PATH}`
export type DeleteUserResponses = JsonResponses<'v1', DeleteUserOperation>

type ResetUserPasswordOperation = `POST ${typeof ADMIN_USERS_ID_PASSWORD_RESET_PATH}`
export type ResetUserPasswordResponses = JsonResponses<'v1', ResetUserPasswordOperation>

type ListPermissionsOperation = `GET ${typeof ADMIN_PERMISSIONS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ListPermissionsResponses = Omit<JsonResponses<'v1', ListPermissionsOperation>, 200> & { 200: { roles: Record<string, string[]>; permissions: Record<string, string>; scopes: Record<string, string>; endpoints: { method: string; path: string; permission: string; scope: string | null }[] } }

type CreateAdminTokenOperation = `POST ${typeof ADMIN_TOKEN_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type CreateAdminTokenResponses = Omit<JsonResponses<'v1', CreateAdminTokenOperation>, 200> & { 200: { token: string; tokenType: "Bearer"; expiresIn: number } }

type GetAdminProfileOperation = `GET ${typeof ADMIN_ME_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetAdminProfileResponses = Omit<JsonResponses<'v1', GetAdminProfileOperation>, 200> & { 200: { id: number; name: string; email: string; role: string; via: "token" | "session" } }

type UpdateRoleOperation = `PUT ${typeof ADMIN_ROLES_ROLE_PATH}`
// Request fields come from the ShopLab handler.
export type UpdateRoleBody = { permissions: string[] }
// Response verified against the ShopLab handler and its serializer.
export type UpdateRoleResponses = Omit<JsonResponses<'v1', UpdateRoleOperation>, 200> & { 200: { role: string; permissions: string[] } }

export class AdminUsersApi {
    constructor(private readonly request: APIRequestContext) {}

    listUsers(params?: ListUsersParams): Promise<APIResponse> {
        return this.request.get(ADMIN_USERS_PATH, { params })
    }

    exportUsers(params?: ExportUsersParams): Promise<APIResponse> {
        return this.request.get(ADMIN_USERS_EXPORT_CSV_PATH, { params })
    }

    bulkUpdateUsers(body: BulkUpdateUsersBody): Promise<APIResponse> {
        return this.request.post(ADMIN_USERS_BULK_PATH, { data: body })
    }

    getUser(id: number | string): Promise<APIResponse> {
        return this.request.get(ADMIN_USERS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    updateUser(id: number | string, body: UpdateUserBody): Promise<APIResponse> {
        return this.request.patch(ADMIN_USERS_ID_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    deleteUser(id: number | string): Promise<APIResponse> {
        return this.request.delete(ADMIN_USERS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    resetUserPassword(id: number | string): Promise<APIResponse> {
        return this.request.post(ADMIN_USERS_ID_PASSWORD_RESET_PATH.replace('{id}', encodeURIComponent(id)))
    }

    listPermissions(): Promise<APIResponse> {
        return this.request.get(ADMIN_PERMISSIONS_PATH)
    }

    createAdminToken(): Promise<APIResponse> {
        return this.request.post(ADMIN_TOKEN_PATH)
    }

    getAdminProfile(): Promise<APIResponse> {
        return this.request.get(ADMIN_ME_PATH)
    }

    updateRole(role: string, body: UpdateRoleBody): Promise<APIResponse> {
        return this.request.put(ADMIN_ROLES_ROLE_PATH.replace('{role}', encodeURIComponent(role)), { data: body })
    }
}
