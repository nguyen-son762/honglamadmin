import { PaginationReq, SeoDef } from '@/types/app.type'
import { CategoryDef } from '@/features/category/types/category.type'
import { FileDef } from '@/features/media-library/types/file.type'
import { ProductGroupDef } from './product-group.type'
import { ProductMaterialDef } from './product-material.type'
import { ProductPurposeDef } from './product-purpose.type'
import { ProductTasteDef } from './product-taste.type'

export type ProductVariantDef = {
  id: number
  documentId: string
  name: string
  sku: string
  orderNumber: number
  variant: string
  price: string
  priceMarket: any
  vat: number
  createdAt: string
  updatedAt: string
  publishedAt: string
  misaProductId: any
  weight: any
  thumbnail: FileDef | null
  product: ProductDef | null
}

export type ProductDef = {
  id: number
  documentId: string
  name: string
  slogan: string
  sku: string | undefined
  price: string | undefined
  priceMarket: string | undefined
  description: string | undefined
  addon: string | undefined
  productInfo: string | undefined
  content: string | undefined
  saleInfo: string | undefined
  type: string | undefined
  isPublic: boolean
  publicTime: string | undefined
  totalView: string | undefined
  author: string | undefined
  rating: string | undefined
  totalReview: string | undefined
  orderNumber: string | undefined
  createdAt: string
  updatedAt: string
  vat: string | undefined
  publishedAt: string
  locale: string
  slug: string
  thumbnail: FileDef | null
  seo?: SeoDef
  productMaterial?: ProductMaterialDef
  productTastes: ProductTasteDef[]
  productPurposes: ProductPurposeDef[]
  productVariants: ProductVariantDef[]
  category: CategoryDef
  groups: ProductGroupDef[]
  localizations: ProductDef[]
}

export type CreateProductReq = {
  title: string
  description: string
  thumbnail: number
  isPublic: boolean
  orderNumber: string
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
    url?: string
  }
  content: string
  locale?: string
}

export type GetProductParams = PaginationReq & {
  category?: string
  search?: string
}

export type ProductVariantUpdateFormData = {
  name?: string
  price?: number
  weight?: number
  thumbnail?: number
}
