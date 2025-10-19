import { useQuery } from '@tanstack/react-query'
import { getPaymentMethodApi } from '../apis/payment-method.api'
import { GetPaymentMethodParams } from '../types/payment-method.type'

export const usePaymentMethod = (params: GetPaymentMethodParams) => {
  const query = useQuery({
    queryKey: ['usePaymentMethod', params],
    queryFn: () => getPaymentMethodApi(params),
  })
  return query
}
