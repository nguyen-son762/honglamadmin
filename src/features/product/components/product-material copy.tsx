import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useProductMaterial } from '../hooks/use-product-material'

type Props = {
  values: string
  onChange: (values: string) => void
  locale?: LocaleDef
}

const ProductMaterial: FC<Props> = ({ values, locale = 'vi', onChange }) => {
  const { data: productMaterialList } = useProductMaterial({
    page: 1,
    pageSize: 1000,
    locale,
  })
  return (
    <Select value={values} onValueChange={onChange}>
      <SelectTrigger className='w-full'>
        <SelectValue placeholder='Chọn loại quả' />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {productMaterialList?.data.map((item) => (
            <SelectItem key={item.id} value={item.id.toString()}>
              {item.name}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export default ProductMaterial
