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
import { useOrderStatus } from '../hooks/use-order-status'

type Props = {
  value: string
  onChange: (value: string) => void
  locale?: LocaleDef
}

const SelectOrderStatus: FC<Props> = ({ value, locale = 'vi', onChange }) => {
  const { data, isPending } = useOrderStatus({
    page: 1,
    pageSize: 1000,
    locale,
  })
  if (isPending) return <CustomLoading />

  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className='w-56'>
        <SelectValue placeholder='Trạng thái xử lý' />
      </SelectTrigger>
      <SelectContent>
        {data?.data.map((item, index) => (
          <SelectItem key={index} id={item.documentId} value={item.documentId}>
            {item.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default SelectOrderStatus
