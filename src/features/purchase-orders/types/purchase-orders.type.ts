import { PaginationReq } from '@/types/app.type'
import { OrderStatusDef } from './order-status'
import { PaymentMethodDef } from './payment-method.type'

export type GetPurchaseOrdersParams = PaginationReq & {
  order_code?: string
  customer_name?: string
  customer_phone?: string
  customer_email?: string
  customer_address?: string
  createdAt?: string
  paymentMethod?: string
  orderStatus?: string
}

export type PurchaseOrderDef = {
  id: number
  documentId: string
  customerName: string
  customerAddress: string
  customerWard: string
  customerDistrict: string
  customerCity: string
  orderNote: string
  taxAmount: string
  status: string
  statusPayment: string
  totalAmount: string
  discountAmount: string
  voucherApply: string | null
  createdAt: string
  updatedAt: string
  orderCode: string
  publishedAt: string
  isPaid: boolean
  customerPhone: string
  customerEmail: string
  session: string
  orderStatus: OrderStatusDef
  orderItems: {
    id: number
    documentId: string
    productName: string
    productSku: string
    quantity: number
    subtotal: string
    taxtAmount: string
    discountAmount: string
    createdAt: string
    updatedAt: string
    publishedAt: string
    productVariant: string
  }[]
  paymentMethod: PaymentMethodDef
  user: {
    id: number
    documentId: string
    username: string
    email: string
    provider: string
    confirmed: boolean
    blocked: boolean
    createdAt: string
    updatedAt: string
    publishedAt: string
    fullname: string
    phoneNumber: string
    address: string
    sex: string
    birthday: string
  }
  localizations: PurchaseOrderDef[]
}
