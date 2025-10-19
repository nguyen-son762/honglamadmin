import { LocaleParams, PaginationReq } from '@/types/app.type'

export type PaymentMethodDef = {
  id: number
  documentId: string
  name: string
  description: string
  code: string
  function: string | null
  createdAt: string
  updatedAt: string
  publishedAt: string
}

export type GetPaymentMethodParams = PaginationReq & {
  name?: string
} & LocaleParams
