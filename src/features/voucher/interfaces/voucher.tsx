export interface IVoucher {
  id: number
  documentId: string
  code: string
  title: string
  description: string
  discountType: 'PERCENT' | 'AMOUNT'
  discountValue: number
  maxDiscountAmount: number
  startDate?: string
  endDate?: string
  isActive: boolean
  usageLimit: number
  usedCount: number
  perUserLimit: number
  createdAt: string
  updatedAt: string
  publishedAt: string
  minOrderValue: number
}

export interface IProductVariant {
  name: string
  sku: string
  price: number
  priceMarket: number
}

export interface IVoucherRequiredProduct {
  voucher: IVoucher
  product: IProductVariant
  minQty: number
}

export interface GetVouchersParams {
  page: number
  pageSize: number
}
