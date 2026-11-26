import type { APIRequestContext, APIResponse } from '@playwright/test'
import type { JsonResponses, QueryParams } from './generated/api-types'
import type { FlagCatalogueEntry } from './test-controls.api'
import type { Experiment } from './test-observability.api'

const ADMIN_REPORTS_SALES_PATH = '/api/admin/reports/sales'
const ADMIN_REPORTS_SALES_CSV_PATH = '/api/admin/reports/sales.csv'
const ADMIN_AUDIT_PATH = '/api/admin/audit'
const ADMIN_FLAGS_PATH = '/api/admin/flags'
const ADMIN_REPORTS_SALES_JSON_PATH = '/api/admin/reports/sales.json'
const ADMIN_REPORTS_SALES_PNG_PATH = '/api/admin/reports/sales.png'
const ADMIN_REPORTS_SALES_PDF_PATH = '/api/admin/reports/sales.pdf'
const ADMIN_REPORTS_SALES_XLSX_PATH = '/api/admin/reports/sales.xlsx'
const ADMIN_REPORTS_UMSAETZE_MONTH_CSV_PATH = '/api/admin/reports/Umsaetze-{month}.csv'
const ADMIN_LOGS_STREAM_PATH = '/api/admin/logs/stream'

type GetSalesReportOperation = `GET ${typeof ADMIN_REPORTS_SALES_PATH}`
export type GetSalesReportParams = QueryParams<'v1', GetSalesReportOperation>
export type GetSalesReportResponses = JsonResponses<'v1', GetSalesReportOperation>

type ExportSalesCsvOperation = `GET ${typeof ADMIN_REPORTS_SALES_CSV_PATH}`
export type ExportSalesCsvParams = QueryParams<'v1', ExportSalesCsvOperation>
export type ExportSalesCsvResponses = JsonResponses<'v1', ExportSalesCsvOperation>

type ListAuditEntriesOperation = `GET ${typeof ADMIN_AUDIT_PATH}`
export type ListAuditEntriesParams = QueryParams<'v1', ListAuditEntriesOperation>
export type ListAuditEntriesResponses = JsonResponses<'v1', ListAuditEntriesOperation>

type GetFlagsOperation = `GET ${typeof ADMIN_FLAGS_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type GetFlagsResponses = Omit<JsonResponses<'v1', GetFlagsOperation>, 200> & { 200: { flags: FlagCatalogueEntry[]; experiments: Experiment[] } }

type ExportSalesJsonOperation = `GET ${typeof ADMIN_REPORTS_SALES_JSON_PATH}`
export type ExportSalesJsonParams = GetSalesReportParams
// Response verified against the ShopLab handler and its serializer.
export type ExportSalesJsonResponses = Omit<JsonResponses<'v1', ExportSalesJsonOperation>, 200> & { 200: GetSalesReportResponses[200] }

type ExportSalesPngOperation = `GET ${typeof ADMIN_REPORTS_SALES_PNG_PATH}`
export type ExportSalesPngParams = GetSalesReportParams
// Response verified against the ShopLab handler and its serializer.
export type ExportSalesPngResponses = Omit<JsonResponses<'v1', ExportSalesPngOperation>, 200> & { 200: never }

type ExportSalesPdfOperation = `GET ${typeof ADMIN_REPORTS_SALES_PDF_PATH}`
export type ExportSalesPdfParams = GetSalesReportParams
// Response verified against the ShopLab handler and its serializer.
export type ExportSalesPdfResponses = Omit<JsonResponses<'v1', ExportSalesPdfOperation>, 200> & { 200: never }

type ExportSalesXlsxOperation = `GET ${typeof ADMIN_REPORTS_SALES_XLSX_PATH}`
export type ExportSalesXlsxParams = GetSalesReportParams
// Response verified against the ShopLab handler and its serializer.
export type ExportSalesXlsxResponses = Omit<JsonResponses<'v1', ExportSalesXlsxOperation>, 200> & { 200: never }

type ExportMonthlySalesCsvOperation = `GET ${typeof ADMIN_REPORTS_UMSAETZE_MONTH_CSV_PATH}`
// Response verified against the ShopLab handler and its serializer.
export type ExportMonthlySalesCsvResponses = Omit<JsonResponses<'v1', ExportMonthlySalesCsvOperation>, 200> & { 200: never }

type StreamLogsOperation = `GET ${typeof ADMIN_LOGS_STREAM_PATH}`
export type StreamLogsParams = { once?: 0 | 1 }
// Response verified against the ShopLab handler and its serializer.
export type StreamLogsResponses = Omit<JsonResponses<'v1', StreamLogsOperation>, 200> & { 200: never }

export class AdminReportsApi {
    constructor(private readonly request: APIRequestContext) {}

    getSalesReport(params?: GetSalesReportParams): Promise<APIResponse> {
        return this.request.get(ADMIN_REPORTS_SALES_PATH, { params })
    }

    exportSalesCsv(params?: ExportSalesCsvParams): Promise<APIResponse> {
        return this.request.get(ADMIN_REPORTS_SALES_CSV_PATH, { params })
    }

    listAuditEntries(params?: ListAuditEntriesParams): Promise<APIResponse> {
        return this.request.get(ADMIN_AUDIT_PATH, { params })
    }

    getFlags(): Promise<APIResponse> {
        return this.request.get(ADMIN_FLAGS_PATH)
    }

    exportSalesJson(params?: ExportSalesJsonParams): Promise<APIResponse> {
        return this.request.get(ADMIN_REPORTS_SALES_JSON_PATH, { params })
    }

    exportSalesPng(params?: ExportSalesPngParams): Promise<APIResponse> {
        return this.request.get(ADMIN_REPORTS_SALES_PNG_PATH, { params })
    }

    exportSalesPdf(params?: ExportSalesPdfParams): Promise<APIResponse> {
        return this.request.get(ADMIN_REPORTS_SALES_PDF_PATH, { params })
    }

    exportSalesXlsx(params?: ExportSalesXlsxParams): Promise<APIResponse> {
        return this.request.get(ADMIN_REPORTS_SALES_XLSX_PATH, { params })
    }

    exportMonthlySalesCsv(month: string): Promise<APIResponse> {
        return this.request.get(ADMIN_REPORTS_UMSAETZE_MONTH_CSV_PATH.replace('{month}', encodeURIComponent(month)))
    }

    streamLogs(params?: StreamLogsParams): Promise<APIResponse> {
        return this.request.get(ADMIN_LOGS_STREAM_PATH, { params })
    }
}
