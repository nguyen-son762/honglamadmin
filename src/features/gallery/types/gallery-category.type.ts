import { LocaleDef, LocaleParams, PaginationReq } from '@/types/app.type'
import { FileDef } from '@/features/media-library/types/file.type'

export type GalleryCategoryDef = {
  id: number
  documentId: string
  title: string
  slug: string
  description: string
  thumbnail: FileDef | null
  totalView: string | null
  publicTime: string
  content: string | null
  locale: LocaleDef
  localizations: GalleryCategoryDef[]
  seo?: {
    title: string
    description: string
  }
  orderNumber: number | null
  createdAt: string
  parent: GalleryCategoryDef | null
}

export type GetGalleryCategoryParams = PaginationReq & {
  name?: string
  parent?: string
  isGetAll?: boolean
} & LocaleParams

export type CreateGalleryCategoryReq = {
  title: string
  description: string
  thumbnail: number
  isPublic: boolean
  orderNumber?: number
  slug: string
  totalView?: number
  publicTime: string
  parent?: number
  author?: string
  seo?: {
    title: string
    keyword?: string
    description: string
    thumbnail?: number
  }
  content: string
  locale?: string
}
