import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import CustomLoading from '@/components/shared/custom-loading'
import { usePaymentMethod } from '../hooks/use-payment-method'

type Props = {
  value: string
  onChange: (value: string) => void
  locale?: LocaleDef
}

const PaymentMethodGroup: FC<Props> = ({ value, locale = 'vi', onChange }) => {
  const { data, isPending } = usePaymentMethod({
    page: 1,
    pageSize: 1000,
    locale,
  })
  if (isPending) return <CustomLoading />

  return (
    <RadioGroup value={value} onValueChange={onChange}>
      {data?.data.map((item, index) => (
        <div key={index} className='flex items-center gap-3'>
          <RadioGroupItem id={item.documentId} value={item.documentId} />
          <Label htmlFor={item.documentId}>{item.description}</Label>
        </div>
      ))}
    </RadioGroup>
  )
}

export default PaymentMethodGroup
