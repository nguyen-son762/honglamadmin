import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { createVoucherApi } from '../api/voucher.api'
import { CreateVoucherFormData } from '../schema/voucher.schema'

export const useCreateVoucher = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateVoucherFormData) => createVoucherApi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vouchers'] })
      toast.success('Tạo voucher thành công!')
    },
    onError: (error: any) => {
      toast.error(
        error?.response?.data?.error?.message || 'Có lỗi xảy ra khi tạo voucher'
      )
    },
  })
}
