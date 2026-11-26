import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonRequest, JsonResponses, QueryParams } from './generated/api-types'
import type { PublicV1 } from './generated/shoplab-api-types'

const CATEGORIES_PATH = '/api/categories'
const PRODUCTS_PATH = '/api/products'
const PRODUCTS_IDORSLUG_PATH = '/api/products/{idOrSlug}'
const PRODUCTS_ID_RECOMMENDATIONS_PATH = '/api/products/{id}/recommendations'
const PRODUCTS_ID_REVIEWS_PATH = '/api/products/{id}/reviews'
const REVIEWS_ID_PATH = '/api/reviews/{id}'
const SEARCH_SUGGESTIONS_PATH = '/api/search/suggestions'
const SEARCH_SUGGEST_PATH = '/api/search/suggest'
const PRODUCTS_ID_STOCK_PATH = '/api/products/{id}/stock'
const PRODUCTS_ID_DELIVERY_ESTIMATE_PATH = '/api/products/{id}/delivery-estimate'
const PRODUCTS_ID_NOTIFY_ME_PATH = '/api/products/{id}/notify-me'
const REVIEWS_ID_HELPFUL_PATH = '/api/reviews/{id}/helpful'
const REVIEWS_ID_PHOTOS_PATH = '/api/reviews/{id}/photos'
const DEALS_PATH = '/api/deals'
const DEALS_STREAM_PATH = '/api/deals/stream'
const STORES_PATH = '/api/stores'
const STORES_SLUG_PATH = '/api/stores/{slug}'
const ENGRAVINGS_PATH = '/api/engravings'
const V2_PRODUCTS_PATH = '/api/v2/products'
const V2_PRODUCTS_IDORSLUG_PATH = '/api/v2/products/{idOrSlug}'
const V2_PRODUCTS_ID_REVIEWS_PATH = '/api/v2/products/{id}/reviews'
const V2_PRODUCTS_ID_RECOMMENDATIONS_PATH = '/api/v2/products/{id}/recommendations'
const V2_CATEGORIES_PATH = '/api/v2/categories'

type GetCategoriesOperation = `GET ${typeof CATEGORIES_PATH}`
export type GetCategoriesParams = QueryParams<'v1', GetCategoriesOperation>
export type GetCategoriesResponses = JsonResponses<'v1', GetCategoriesOperation>

type GetProductsOperation = `GET ${typeof PRODUCTS_PATH}`
export type GetProductsParams = QueryParams<'v1', GetProductsOperation> & { colour?: string }
export type GetProductsResponses = JsonResponses<'v1', GetProductsOperation>

type GetProductOperation = `GET ${typeof PRODUCTS_IDORSLUG_PATH}`
export type GetProductResponses = JsonResponses<'v1', GetProductOperation>

type GetRecommendationsOperation = `GET ${typeof PRODUCTS_ID_RECOMMENDATIONS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetRecommendationsResponses = Omit<JsonResponses<'v1', GetRecommendationsOperation>, 200> & { 200: { items: PublicV1.Schemas["Product"][]; total: number; limit: number; offset: number } }

type GetReviewsOperation = `GET ${typeof PRODUCTS_ID_REVIEWS_PATH}`
export type GetReviewsParams = QueryParams<'v1', GetReviewsOperation>
export type GetReviewsResponses = JsonResponses<'v1', GetReviewsOperation>

type CreateReviewOperation = `POST ${typeof PRODUCTS_ID_REVIEWS_PATH}`
export type CreateReviewBody = JsonRequest<'v1', CreateReviewOperation>
export type CreateReviewResponses = JsonResponses<'v1', CreateReviewOperation>

type DeleteReviewOperation = `DELETE ${typeof REVIEWS_ID_PATH}`
export type DeleteReviewResponses = JsonResponses<'v1', DeleteReviewOperation>

type GetSearchSuggestionsOperation = `GET ${typeof SEARCH_SUGGESTIONS_PATH}`
export type GetSearchSuggestionsParams = QueryParams<'v1', GetSearchSuggestionsOperation>
export type GetSearchSuggestionsResponses = JsonResponses<'v1', GetSearchSuggestionsOperation>

type SuggestSearchOperation = `GET ${typeof SEARCH_SUGGEST_PATH}`
export type SuggestSearchParams = QueryParams<'v1', SuggestSearchOperation>
export type SuggestSearchResponses = JsonResponses<'v1', SuggestSearchOperation>

type GetStockOperation = `GET ${typeof PRODUCTS_ID_STOCK_PATH}`
export type GetStockResponses = JsonResponses<'v1', GetStockOperation>

type GetDeliveryEstimateOperation = `GET ${typeof PRODUCTS_ID_DELIVERY_ESTIMATE_PATH}`
export type GetDeliveryEstimateParams = QueryParams<'v1', GetDeliveryEstimateOperation>
export type GetDeliveryEstimateResponses = JsonResponses<'v1', GetDeliveryEstimateOperation>

type SubscribeToRestockOperation = `POST ${typeof PRODUCTS_ID_NOTIFY_ME_PATH}`
export type SubscribeToRestockBody = JsonRequest<'v1', SubscribeToRestockOperation>
export type SubscribeToRestockResponses = JsonResponses<'v1', SubscribeToRestockOperation>

type MarkReviewHelpfulOperation = `POST ${typeof REVIEWS_ID_HELPFUL_PATH}`
export type MarkReviewHelpfulResponses = JsonResponses<'v1', MarkReviewHelpfulOperation>

type UploadReviewPhotosOperation = `POST ${typeof REVIEWS_ID_PHOTOS_PATH}`
export type UploadReviewPhotosUpload = FormData
export type UploadReviewPhotosResponses = JsonResponses<'v1', UploadReviewPhotosOperation>

type GetDealsOperation = `GET ${typeof DEALS_PATH}`
export type GetDealsResponses = JsonResponses<'v1', GetDealsOperation>

type StreamDealsOperation = `GET ${typeof DEALS_STREAM_PATH}`
export type StreamDealsResponses = JsonResponses<'v1', StreamDealsOperation>

type GetStoresOperation = `GET ${typeof STORES_PATH}`
export type GetStoresParams = QueryParams<'v1', GetStoresOperation>
export type GetStoresResponses = JsonResponses<'v1', GetStoresOperation>

type GetStoreOperation = `GET ${typeof STORES_SLUG_PATH}`
export type GetStoreResponses = JsonResponses<'v1', GetStoreOperation>

type CreateEngravingOperation = `POST ${typeof ENGRAVINGS_PATH}`
export type CreateEngravingBody = JsonRequest<'v1', CreateEngravingOperation>
export type CreateEngravingResponses = JsonResponses<'v1', CreateEngravingOperation>

type GetProductsV2Operation = `GET ${typeof V2_PRODUCTS_PATH}`
export type GetProductsV2Params = QueryParams<'v2', GetProductsV2Operation> & Omit<GetProductsParams, 'limit' | 'offset'>
export type GetProductsV2Responses = JsonResponses<'v2', GetProductsV2Operation>

type GetProductV2Operation = `GET ${typeof V2_PRODUCTS_IDORSLUG_PATH}`
export type GetProductV2Responses = JsonResponses<'v2', GetProductV2Operation>

type GetReviewsV2Operation = `GET ${typeof V2_PRODUCTS_ID_REVIEWS_PATH}`
export type GetReviewsV2Params = QueryParams<'v2', GetReviewsV2Operation> & Pick<GetReviewsParams, 'sort' | 'order'>
export type GetReviewsV2Responses = JsonResponses<'v2', GetReviewsV2Operation>

type GetRecommendationsV2Operation = `GET ${typeof V2_PRODUCTS_ID_RECOMMENDATIONS_PATH}`
export type GetRecommendationsV2Params = QueryParams<'v2', GetRecommendationsV2Operation>
export type GetRecommendationsV2Responses = JsonResponses<'v2', GetRecommendationsV2Operation>

type GetCategoriesV2Operation = `GET ${typeof V2_CATEGORIES_PATH}`
export type GetCategoriesV2Params = QueryParams<'v2', GetCategoriesV2Operation>
export type GetCategoriesV2Responses = JsonResponses<'v2', GetCategoriesV2Operation>

export type ProductsParams = GetProductsParams

export class CatalogueApi {
    constructor(private readonly request: APIRequestContext) {}

    getCategories(params?: GetCategoriesParams): Promise<APIResponse> {
        return this.request.get(CATEGORIES_PATH, { params })
    }

    getProducts(params?: GetProductsParams): Promise<APIResponse> {
        return this.request.get(PRODUCTS_PATH, { params })
    }

    getProduct(idOrSlug: string): Promise<APIResponse> {
        return this.request.get(PRODUCTS_IDORSLUG_PATH.replace('{idOrSlug}', encodeURIComponent(idOrSlug)))
    }

    getRecommendations(id: number | string): Promise<APIResponse> {
        return this.request.get(PRODUCTS_ID_RECOMMENDATIONS_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getReviews(id: number | string, params?: GetReviewsParams): Promise<APIResponse> {
        return this.request.get(PRODUCTS_ID_REVIEWS_PATH.replace('{id}', encodeURIComponent(id)), { params })
    }

    createReview(id: number | string, body: CreateReviewBody): Promise<APIResponse> {
        return this.request.post(PRODUCTS_ID_REVIEWS_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    deleteReview(id: number | string): Promise<APIResponse> {
        return this.request.delete(REVIEWS_ID_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getSearchSuggestions(params?: GetSearchSuggestionsParams): Promise<APIResponse> {
        return this.request.get(SEARCH_SUGGESTIONS_PATH, { params })
    }

    suggestSearch(params?: SuggestSearchParams): Promise<APIResponse> {
        return this.request.get(SEARCH_SUGGEST_PATH, { params })
    }

    getStock(id: number | string): Promise<APIResponse> {
        return this.request.get(PRODUCTS_ID_STOCK_PATH.replace('{id}', encodeURIComponent(id)))
    }

    getDeliveryEstimate(id: number | string, params?: GetDeliveryEstimateParams): Promise<APIResponse> {
        return this.request.get(PRODUCTS_ID_DELIVERY_ESTIMATE_PATH.replace('{id}', encodeURIComponent(id)), { params })
    }

    subscribeToRestock(id: number | string, body: SubscribeToRestockBody): Promise<APIResponse> {
        return this.request.post(PRODUCTS_ID_NOTIFY_ME_PATH.replace('{id}', encodeURIComponent(id)), { data: body })
    }

    markReviewHelpful(id: number | string): Promise<APIResponse> {
        return this.request.post(REVIEWS_ID_HELPFUL_PATH.replace('{id}', encodeURIComponent(id)))
    }

    uploadReviewPhotos(id: number | string, upload: UploadReviewPhotosUpload): Promise<APIResponse> {
        return this.request.post(REVIEWS_ID_PHOTOS_PATH.replace('{id}', encodeURIComponent(id)), { multipart: upload })
    }

    getDeals(): Promise<APIResponse> {
        return this.request.get(DEALS_PATH)
    }

    streamDeals(): Promise<APIResponse> {
        return this.request.get(DEALS_STREAM_PATH)
    }

    getStores(params?: GetStoresParams): Promise<APIResponse> {
        return this.request.get(STORES_PATH, { params })
    }

    getStore(slug: string): Promise<APIResponse> {
        return this.request.get(STORES_SLUG_PATH.replace('{slug}', encodeURIComponent(slug)))
    }

    createEngraving(body: CreateEngravingBody): Promise<APIResponse> {
        return this.request.post(ENGRAVINGS_PATH, { data: body })
    }

    getProductsV2(params?: GetProductsV2Params): Promise<APIResponse> {
        return this.request.get(V2_PRODUCTS_PATH, { params })
    }

    getProductV2(idOrSlug: string): Promise<APIResponse> {
        return this.request.get(V2_PRODUCTS_IDORSLUG_PATH.replace('{idOrSlug}', encodeURIComponent(idOrSlug)))
    }

    getReviewsV2(id: string, params?: GetReviewsV2Params): Promise<APIResponse> {
        return this.request.get(V2_PRODUCTS_ID_REVIEWS_PATH.replace('{id}', encodeURIComponent(id)), { params })
    }

    getRecommendationsV2(id: string, params?: GetRecommendationsV2Params): Promise<APIResponse> {
        return this.request.get(V2_PRODUCTS_ID_RECOMMENDATIONS_PATH.replace('{id}', encodeURIComponent(id)), { params })
    }

    getCategoriesV2(params?: GetCategoriesV2Params): Promise<APIResponse> {
        return this.request.get(V2_CATEGORIES_PATH, { params })
    }
}
