import { LocaleDef, LocaleParams, PaginationReq } from '@/types/app.type'
import { FileDef } from '@/features/media-library/types/file.type'

export type ProductGroupDef = {
  id: number
  documentId: string
  name: string
  slug: string
  description: string
  thumbnail: FileDef | null
  totalView: string | null
  isPublic: boolean
  publicTime: string
  content: string | null
  locale: LocaleDef
  localizations: ProductGroupDef[]
  seo?: {
    title: string
    description: string
  }
  orderNumber: number | null
  createdAt: string
}

export type GetProductGroupParams = PaginationReq & {
  name?: string
} & LocaleParams

export type CreateProductGroupReq = {
  name: string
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
