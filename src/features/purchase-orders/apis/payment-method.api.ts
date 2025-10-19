import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  GetPaymentMethodParams,
  PaymentMethodDef,
} from '../types/payment-method.type'

export const getPaymentMethodApi = (
  params: GetPaymentMethodParams
): Promise<PaginationResponseDef<PaymentMethodDef>> => {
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

  return api.get(`/payment-methods?${query}`)
}
