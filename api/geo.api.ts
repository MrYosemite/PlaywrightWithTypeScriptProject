import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonResponses } from './generated/api-types'
import type { ListAddressesResponses } from './users.api'

const COUNTRIES_PATH = '/api/countries'
const GEO_ADDRESSES_PATH = '/api/geo/addresses'
const GEO_REGIONS_PATH = '/api/geo/regions'
const GEO_CITIES_PATH = '/api/geo/cities'
const GEO_POSTCODE_PATH = '/api/geo/postcode'
const ADDRESSES_PATH = '/api/addresses'

type GetCountriesOperation = `GET ${typeof COUNTRIES_PATH}`
export type GetCountriesResponses = JsonResponses<'v1', GetCountriesOperation>

type SearchAddressesOperation = `GET ${typeof GEO_ADDRESSES_PATH}`
export type SearchAddressesParams = { q?: string }
// Response verified against the ShopLab handler and its serializer.
export type SearchAddressesResponses = Omit<JsonResponses<'v1', SearchAddressesOperation>, 200> & { 200: { id: string; street: string; postcode: string; city: string; region: string; country: string; label: string }[] }

type GetRegionsOperation = `GET ${typeof GEO_REGIONS_PATH}`
export type GetRegionsParams = { country: string }
// Response verified against the ShopLab handler and its serializer.
export type GetRegionsResponses = Omit<JsonResponses<'v1', GetRegionsOperation>, 200> & { 200: { code: string; name: string }[] }

type GetCitiesOperation = `GET ${typeof GEO_CITIES_PATH}`
export type GetCitiesParams = { region: string }
// Response verified against the ShopLab handler and its serializer.
export type GetCitiesResponses = Omit<JsonResponses<'v1', GetCitiesOperation>, 200> & { 200: { name: string }[] }

type LookupPostcodeOperation = `GET ${typeof GEO_POSTCODE_PATH}`
export type LookupPostcodeParams = { postcode: string; city?: string }
// Response verified against the ShopLab handler and its serializer.
export type LookupPostcodeResponses = Omit<JsonResponses<'v1', LookupPostcodeOperation>, 200> & { 200: { postcode: string; city: string; valid: boolean | null; message: string | null } }

type GetAddressesOperation = `GET ${typeof ADDRESSES_PATH}`
export type GetAddressesParams = { limit?: number; offset?: number }
// Response verified against the ShopLab handler and its serializer.
export type GetAddressesResponses = Omit<JsonResponses<'v1', GetAddressesOperation>, 200> & { 200: ListAddressesResponses[200] }

export class GeoApi {
    constructor(private readonly request: APIRequestContext) {}

    getCountries(): Promise<APIResponse> {
        return this.request.get(COUNTRIES_PATH)
    }

    searchAddresses(params?: SearchAddressesParams): Promise<APIResponse> {
        return this.request.get(GEO_ADDRESSES_PATH, { params })
    }

    getRegions(params: GetRegionsParams): Promise<APIResponse> {
        return this.request.get(GEO_REGIONS_PATH, { params })
    }

    getCities(params: GetCitiesParams): Promise<APIResponse> {
        return this.request.get(GEO_CITIES_PATH, { params })
    }

    lookupPostcode(params: LookupPostcodeParams): Promise<APIResponse> {
        return this.request.get(GEO_POSTCODE_PATH, { params })
    }

    getAddresses(params?: GetAddressesParams): Promise<APIResponse> {
        return this.request.get(ADDRESSES_PATH, { params })
    }
}
