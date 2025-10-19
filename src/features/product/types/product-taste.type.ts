import { LocaleDef, LocaleParams, PaginationReq } from '@/types/app.type'

export type ProductTasteDef = {
  documentId: string
  id: number
  name: string
  slug: string
  description: string
  locale: LocaleDef
  localizations: ProductTasteDef[]
  seo?: {
    title: string
    description: string
  }
  createdAt: string
}

export type GetProductTasteParams = PaginationReq & {
  name?: string
} & LocaleParams
