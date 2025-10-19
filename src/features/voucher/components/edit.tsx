import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { IconEdit } from '@tabler/icons-react'
import { toast } from 'sonner'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { editVoucherApi } from '../api/voucher.api'
import { useVouchers } from '../hooks/use-vouchers'
import { IVoucher } from '../interfaces/voucher'
import {
  CreateVoucherFormData,
  createVoucherSchema,
} from '../schema/voucher.schema'
import FormVoucher from './form'

const ButtonEditVoucher = ({ row }: { row: IVoucher }) => {
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const { pagination } = usePaginationLocal()
  const { refetch } = useVouchers({
    page: pagination.page,
    pageSize: pagination.pageSize,
  })
  const form = useForm({
    resolver: zodResolver(createVoucherSchema),
    defaultValues: {
      code: row.code,
      title: row.title,
      description: row.description,
      discount_type: row.discountType,
      discount_value: row.discountValue,
      max_discount_amount: row.maxDiscountAmount,
      start_date: row.startDate,
      end_date: row.endDate,
      is_active: row.isActive,
      usage_limit: row.usageLimit,
      used_count: row.usedCount,
      min_order_value: row.minOrderValue,
    },
  })

  const onSubmit = async (data: CreateVoucherFormData) => {
    setLoading(true)
    try {
      await editVoucherApi(row.documentId, data)
      await refetch()
      toast.success('Cập nhật voucher thành công')
      setOpen(false)
    } catch (error) {
      toast.error('Cập nhật voucher thất bại')
    }
    setLoading(false)
  }
  return (
    <Dialog open={open} onOpenChange={() => setOpen(!open)}>
      <DialogTrigger asChild>
        <Button variant='outline' size={'icon'}>
          <IconEdit />
        </Button>
      </DialogTrigger>
      <DialogContent className='w-[750px] !max-w-[1000px]'>
        <DialogHeader>
          <DialogTitle>Chỉnh sửa Voucher</DialogTitle>
          <DialogDescription>
            Nhập thông tin theo form bên dưới và ấn lưu lại
          </DialogDescription>
        </DialogHeader>
        <div className='mt-4 w-[700px]'>
          <FormVoucher
            form={form}
            onSubmit={onSubmit}
            isPending={loading}
            buttonLabel='Lưu thay đổi'
            onClose={() => setOpen(false)}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ButtonEditVoucher
