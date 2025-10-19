import { LocaleDef, LocaleParams, PaginationReq } from '@/types/app.type'
import { FileDef } from '@/features/media-library/types/file.type'

export type GalleryGroupDef = {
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
  localizations: GalleryGroupDef[]
  seo?: {
    title: string
    description: string
  }
  orderNumber: number | null
  createdAt: string
}

export type GetGalleryGroupParams = PaginationReq & {
  name?: string
} & LocaleParams

export type CreateGalleryGroupReq = {
  title: string
  description: string
  thumbnail: number
  isPublic: boolean
  orderNumber?: number
  slug: string
  totalView?: number
  publicTime: string
  categories?: number
  seo?: {
    title: string
    keyword?: string
    description: string
    thumbnail?: number
  }
  content: string
  locale?: string
}
