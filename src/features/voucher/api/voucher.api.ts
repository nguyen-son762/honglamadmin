import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import { GetVouchersParams, IVoucher } from '../interfaces/voucher'
import { CreateVoucherFormData } from '../schema/voucher.schema'

export const getVouchersApi = (
  params: GetVouchersParams
): Promise<PaginationResponseDef<IVoucher>> => {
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
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/vouchers?${query}`)
}

export const createVoucherApi = (
  data: CreateVoucherFormData
): Promise<IVoucher> => {
  return api.post('/vouchers', { data })
}
export const editVoucherApi = (
  documentId: string,
  data: CreateVoucherFormData
): Promise<IVoucher> => {
  return api.put(`/vouchers/${documentId}`, { data })
}
