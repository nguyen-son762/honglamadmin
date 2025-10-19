import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import CustomLoading from '@/components/shared/custom-loading'
import { usePaymentMethod } from '../hooks/use-payment-method'

type Props = {
  value: string
  onChange: (value: string) => void
  locale?: LocaleDef
}

const SelectPaymentMethod: FC<Props> = ({ value, locale = 'vi', onChange }) => {
  const { data, isPending } = usePaymentMethod({
    page: 1,
    pageSize: 1000,
    locale,
  })
  if (isPending) return <CustomLoading />

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className='w-56'>
        <SelectValue placeholder='Phương thức thanh toán' />
      </SelectTrigger>
      <SelectContent>
        {data?.data.map((item, index) => (
          <SelectItem key={index} id={item.documentId} value={item.documentId}>
            {item.description}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default SelectPaymentMethod
