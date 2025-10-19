import { LocaleDef, LocaleParams, PaginationReq } from '@/types/app.type'

export type ProductPurposeDef = {
  id: number
  documentId: string
  name: string
  slug: string
  description: string
  locale: LocaleDef
  localizations: ProductPurposeDef[]
  seo?: {
    title: string
    description: string
  }
  createdAt: string
}

export type GetProductPurposeParams = PaginationReq & {
  name?: string
} & LocaleParams
