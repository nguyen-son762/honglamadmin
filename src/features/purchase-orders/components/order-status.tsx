import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import CustomLoading from '@/components/shared/custom-loading'
import { useOrderStatus } from '../hooks/use-order-status'
import { OrderStatusDef } from '../types/order-status'

type Props = {
  value: string
  onChange: (value: string) => void
  locale?: LocaleDef
  orderStatus: OrderStatusDef
}

const OrderStatusGroup: FC<Props> = ({
  value,
  locale = 'vi',
  onChange,
  orderStatus,
}) => {
  const { data, isPending } = useOrderStatus({
    page: 1,
    pageSize: 1000,
    locale,
  })
  if (isPending) return <CustomLoading />

  return (
    <>
      <p className='mb-2'>
        Trạng thái xử lý:{' '}
        <Badge className='text-sm' variant={orderStatus?.badge}>
          {orderStatus?.name}
        </Badge>{' '}
      </p>

      <RadioGroup value={value} onValueChange={onChange}>
        {data?.data.map((item, index) => (
          <div key={index} className='flex items-center gap-3'>
            <RadioGroupItem id={item.documentId} value={item.documentId} />
            <Label htmlFor={item.documentId}>{item.name}</Label>
          </div>
        ))}
      </RadioGroup>
    </>
  )
}

export default OrderStatusGroup
