import { PaginationReq } from '@/types/app.type'

export type GetStoresParams = PaginationReq

export type StoreDef = {
  id: number
  documentId: string
  name: string
  description: string
  content: string
  thumbnail: string
  createdAt: string
  totalView: string

  updatedAt: string
  publishedAt: string
  productVariant: string
  seo: {
    id: number
    title: string
    description: string
    keyword: string
    thumbnail: {
      id: number
      documentId: string
    }
  }
  publicTime: string
  isPublic: boolean
  orderNumber: string
  phoneNumber: string
  email: string
  fax: string
  website: string
  taxNumber: string
  dateLaw?: string
  dateStart?: string
  timeOpen?: string
  timeClose?: string
  latitude?: string
  longitude?: string
  address?: string
  city?: string
  ward?: string

  lawId?: string
  legalRepresentative?: string
  activity?: string
  localizations: StoreDef[]
}

export type CreateStoreReq = {
  name: string
  description?: string
  thumbnail: number
  isPublic: boolean
  orderNumber?: number
  phoneNumber?: string
  email?: string
  fax?: string
  website?: string
  Latitude?: string
  Longitude?: string
  address?: string
  city?: number | string
  ward?: string
  taxNumber?: string
  dateLaw?: string
  dateStart?: string
  timeOpen?: string
  timeClose?: string
  lawId?: string
  legalRepresentative?: string
  activity?: string
  totalView?: number
  publicTime?: string
  seo?: {
    title: string
    keyword?: string
    description: string
    thumbnail?: string | number
  }
  content?: string
  locale?: string
}
