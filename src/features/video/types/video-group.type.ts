import { LocaleDef, LocaleParams, PaginationReq } from '@/types/app.type'
import { FileDef } from '@/features/media-library/types/file.type'

export type VideoGroupDef = {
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
  localizations: VideoGroupDef[]
  seo?: {
    title: string
    description: string
  }
  orderNumber: number | null
  createdAt: string
}

export type GetVideoGroupParams = PaginationReq & {
  name?: string
} & LocaleParams

export type CreateVideoGroupReq = {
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
