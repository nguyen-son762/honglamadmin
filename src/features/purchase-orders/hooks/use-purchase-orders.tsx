import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  getPurchaseOrdersApi,
  removePurchaseOrderApi,
} from '../apis/purchase-orders.api'
import { GetPurchaseOrdersParams } from '../types/purchase-orders.type'

export const usePurchaseOrders = (params: GetPurchaseOrdersParams) => {
  const query = useQuery({
    queryKey: ['usePurchaseOrders', params],
    queryFn: () => getPurchaseOrdersApi(params),
  })
  return query
}

export const useRemovePurchaseOrder = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removePurchaseOrderApi,
    onSuccess: () => {
      toast.success('Xoá đơn hàng thành công')
      queryClient.invalidateQueries({
        queryKey: ['usePurchaseOrders'],
      })
    },
  })

  return mutation
}
