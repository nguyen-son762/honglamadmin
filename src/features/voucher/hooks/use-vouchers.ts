import { useQuery } from '@tanstack/react-query'
import { getVouchersApi } from '../api/voucher.api'
import { GetVouchersParams } from '../interfaces/voucher'

export const useVouchers = (params: GetVouchersParams) => {
  const { data, isLoading, error, isPending, refetch } = useQuery({
    queryKey: ['vouchers'],
    queryFn: () => getVouchersApi(params),
  })

  return { data, isLoading, error, isPending, refetch }
}
