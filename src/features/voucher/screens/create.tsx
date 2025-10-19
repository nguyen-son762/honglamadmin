import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Main } from '@/components/layout/main'
import FormVoucher from '../components/form'
import { useCreateVoucher } from '../hooks/use-create-voucher'
import {
  createVoucherSchema,
  CreateVoucherFormData,
} from '../schema/voucher.schema'

const CreateVoucher = () => {
  const navigate = useNavigate()
  const createVoucherMutation = useCreateVoucher()

  const form = useForm({
    resolver: zodResolver(createVoucherSchema),
    defaultValues: {
      code: '',
      title: '',
      description: '',
      discount_type: 'PERCENT' as const,
      discount_value: 0,
      max_discount_amount: 0,
      start_date: '',
      end_date: '',
      is_active: true,
      usage_limit: 1,
      used_count: 0,
      per_user_limit: 1,
      min_order_value: 0,
    },
  })

  const onSubmit = (data: CreateVoucherFormData) => {
    createVoucherMutation.mutate(data, {
      onSuccess: () => {
        navigate({ to: '/voucher' })
      },
    })
  }

  return (
    <Main>
      <div className='container mx-auto py-6'>
        <div className='mb-6'>
          <h1 className='text-3xl font-bold'>Tạo Voucher Mới</h1>
          <p className='text-muted-foreground'>
            Nhập thông tin để tạo voucher mới
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Thông tin Voucher</CardTitle>
            <CardDescription>
              Điền đầy đủ thông tin bên dưới để tạo voucher
            </CardDescription>
          </CardHeader>
          <CardContent>
            <FormVoucher
              form={form}
              onSubmit={onSubmit}
              isPending={createVoucherMutation.isPending}
              buttonLabel='Tạo Voucher'
              onClose={() => navigate({ to: '/voucher' })}
            />
          </CardContent>
        </Card>
      </div>
    </Main>
  )
}

export default CreateVoucher
