import { LocaleParams, PaginationReq } from '@/types/app.type'

export type OrderStatusDef = {
  id: number
  documentId: string
  name: string
  code: string
  badge: 'default' | 'secondary' | 'destructive' | 'outline'
  createdAt: string
  updatedAt: string
  publishedAt: string
}

export type GetOrderStatusParams = PaginationReq & {
  name?: string
} & LocaleParams
