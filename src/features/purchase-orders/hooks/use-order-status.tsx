import { useQuery } from '@tanstack/react-query'
import { getOrderStatusApi } from '../apis/order-status'
import { GetOrderStatusParams } from '../types/order-status'

export const useOrderStatus = (params: GetOrderStatusParams) => {
  const query = useQuery({
    queryKey: ['useOrderStatus', params],
    queryFn: () => getOrderStatusApi(params),
  })
  return query
}
