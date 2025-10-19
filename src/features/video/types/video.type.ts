import { PaginationReq } from '@/types/app.type'
import { CategoryDef } from '@/features/category/types/category.type'
import { FileDef } from '@/features/media-library/types/file.type'

export type VideoDef = {
  id: number
  documentId: string
  title: string
  slug: string
  description: string
  content: string
  categories: CategoryDef[]
  thumbnail: FileDef | null
  tags: string[]
  createdAt: string
  updatedAt: string
  seoId: string
  author?: string
  localizations: VideoDef[]
}

export type CreateVideoReq = {
  title: string
  description: string
  thumbnail: number
  isPublic: boolean
  orderNumber?: number
  slug: string
  totalView?: string
  publicTime: string
  categories?: string[]
  author?: string
  groups?: string[]
  seo?: {
    title: string
    keyword?: string
    description: string
    thumbnail?: number
  }
  content: string
  locale?: string
}

export type GetVideoParams = PaginationReq
