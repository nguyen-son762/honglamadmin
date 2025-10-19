import { LocaleDef, LocaleParams, PaginationReq } from '@/types/app.type'

export type ProductMaterialDef = {
  documentId: string
  id: number
  name: string
  slug: string
  description: string
  locale: LocaleDef
  localizations: ProductMaterialDef[]
  seo?: {
    title: string
    description: string
  }
  createdAt: string
}

export type GetProductMaterialParams = PaginationReq & {
  name?: string
} & LocaleParams
