import { LocaleDef } from '@/types/app.type'

export type CategoryDef = {
  id: number
  documentId: string
  name: string
  slug: string
  slogan: string
  description: string
  content: string
  isPublic: boolean
  publicTime: string | null
  totalView: string | null
  orderNumber: string | null
  createdAt: string
  updatedAt: string
  publishedAt: string
  locale: LocaleDef
}
