import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  GetPurchaseOrdersParams,
  PurchaseOrderDef,
} from '../types/purchase-orders.type'

export const getPurchaseOrdersApi = (
  params: GetPurchaseOrdersParams
): Promise<PaginationResponseDef<PurchaseOrderDef>> => {
  const filters: any = {}

  // Thêm các filter cho tìm kiếm
  if (params.order_code) {
    filters.order_code = { $containsi: params.order_code }
  }
  if (params.customer_name) {
    filters.customer_name = { $containsi: params.customer_name }
  }
  if (params.customer_phone) {
    filters.customer_phone = { $containsi: params.customer_phone }
  }
  if (params.customer_email) {
    filters.customer_email = { $containsi: params.customer_email }
  }
  if (params.customer_address) {
    filters.customer_address = { $containsi: params.customer_address }
  }
  if (params.createdAt) {
    const date = new Date(params.createdAt)
    const startOfDay = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    )
    const endOfDay = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate() + 1
    )
    filters.createdAt = {
      $gte: startOfDay.toISOString(),
      $lt: endOfDay.toISOString(),
    }
  }
  if (params.paymentMethod) {
    filters['paymentMethod.documentId'] = params.paymentMethod
  }
  if (params.orderStatus) {
    filters['orderStatus.documentId'] = params.orderStatus
  }

  const query = qs.stringify(
    {
      sort: {
        createdAt: 'desc',
      },
      populate: '*',
      pagination: {
        page: params.page,
        pageSize: params.pageSize,
      },
      filters: Object.keys(filters).length > 0 ? filters : undefined,
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/orders?${query}`)
}

export const getOrderDetailApi = async (
  documentId: string,
  locale: LocaleDef
): Promise<PurchaseOrderDef> => {
  const query = qs.stringify(
    {
      populate: '*',
      pagination: {
        page: 1,
        pageSize: 1, // only fetch the first one
      },
      locale,
    },
    { encodeValuesOnly: true }
  )

  const res = await api.get(`/orders/${documentId}?${query}`)
  return res?.data
}

export const removePurchaseOrderApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(`/orders/${documentId}${locale ? `?locale=${locale}` : ''}`)
}
