import type { Buffer } from 'node:buffer'

export type UploadFile = {
    name: string
    mimeType: string
    buffer: Buffer
}
