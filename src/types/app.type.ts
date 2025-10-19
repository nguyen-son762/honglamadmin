import { AuthState } from '@/features/auth/types/auth.type'
import { FileDef } from '@/features/media-library/types/file.type'

export type RefreshTokenResponse = AuthState

export type PaginationResponse<T> = {
  pagination: {
    page: number
    pageSize: number
    pageCount: number
    total: number
  }
  results: T[]
}

export type PaginationReq = {
  page: number
  pageSize: number
}

export type PaginationDef = {
  page: number
  pageSize: number
}

export type PaginationResponseDef<T> = {
  meta: {
    pagination: {
      page: number
      pageSize: number
      pageCount: number
      total: number
    }
  }
  data: T[]
}

export type LocaleDef = 'vi' | 'en'

export type LocaleParams = {
  locale: LocaleDef
}

export type SlugCollectionType =
  | 'POST'
  | 'FAQ'
  | 'CATEGORY'
  | 'PRODUCT'
  | 'POST_CATEGORY'
  | 'POST_GROUP'
  | 'FAQ_CATEGORY'
  | 'FAQ_GROUP'
  | 'VIDEO'
  | 'VIDEO_CATEGORY'
  | 'VIDEO_GROUP'
  | 'GALLERY'
  | 'GALLERY_CATEGORY'
  | 'GALLERY_GROUP'
  | 'STATIC_PAGE'
  | 'PRODUCT_GROUP'

export type CreateSlugReq = {
  slug: string
  collection_type: SlugCollectionType
}

export type SlugDef = {
  documentId: string
  slug: string
  collection_type: SlugCollectionType
}

export type SeoDef = {
  id: number
  title: string
  description: string
  keyword: string
  thumbnail: FileDef | null
}
