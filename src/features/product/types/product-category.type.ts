import { LocaleDef, LocaleParams, PaginationReq } from '@/types/app.type'
import { FileDef } from '@/features/media-library/types/file.type'

export type ProductCategoryDef = {
  id: number
  documentId: string
  name: string
  slug: string
  description: string
  thumbnail: FileDef | null
  isPublic?: boolean
  totalView: string | null
  content: string | null
  publicTime?: string
  orderNumber?: string
  author?: string
  slogan?: string
  locale: LocaleDef
  localizations: ProductCategoryDef[]
  seo?: {
    title: string
    description: string
  }
  createdAt: string
  parent: ProductCategoryDef | null
  children: ProductCategoryDef[] | null
}

export type GetProductCategoryParams = PaginationReq & {
  name?: string
  parent?: string
  isGetAll?: boolean
} & LocaleParams

export type CreateProductCategoryReq = {
  name: string
  thumbnail: string
  description: string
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
