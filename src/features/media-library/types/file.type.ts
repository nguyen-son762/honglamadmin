import { PaginationReq } from '@/types/app.type'
import { FolderDef } from '@/features/media-library/types/folder.type'

export interface FileDef {
  id: number
  documentId: string
  name: string
  width: number
  height: number
  formats: Formats
  hash: string
  ext: string
  mime: string
  size: number
  url: string
  previewUrl: string | null
  provider: string
  folderPath: string
  createdAt: string
  updatedAt: string
  publishedAt: string
  locale: string | null
  folder: FolderDef
}

export interface Formats {
  thumbnail: Thumbnail
}

export interface Thumbnail {
  ext: string
  url: string
  hash: string
  mime: string
  name: string
  path: any
  size: number
  width: number
  height: number
  sizeInBytes: number
}

export type FileCustomDef = File & { id: string }

export type UploadFileReq = {
  files: File
  fileInfo: {
    name: string
    folder?: number | null
  }
}

export type GetFileReq = {
  sort?: 'createdAt:DESC' | 'createdAt:ASC'
} & PaginationReq
