import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import { GetOrderStatusParams, OrderStatusDef } from '../types/order-status'

export const getOrderStatusApi = (
  params: GetOrderStatusParams
): Promise<PaginationResponseDef<OrderStatusDef>> => {
  const query = qs.stringify(
    {
      populate: '*',
      pagination: {
        page: params.page,
        pageSize: params.pageSize,
      },
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/order-statuses?${query}`)
}
