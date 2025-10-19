import { PaginationReq } from '@/types/app.type'
import { FileDef } from '@/features/media-library/types/file.type'

export type StaticDef = {
  id: number
  documentId: string
  title: string
  slug: string
  description: string
  content: string
  thumbnail: FileDef | null
  tags: string[]
  createdAt: string
  updatedAt: string
  seoId: string
  localizations: StaticDef[]
}

export type CreateStaticReq = {
  title: string
  description: string
  thumbnail: number
  isPublic: boolean
  orderNumber?: number
  slug: string
  totalView?: number
  publicTime: string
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

export type GetStaticParams = PaginationReq
