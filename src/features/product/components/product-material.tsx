import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { useProductMaterial } from '../hooks/use-product-material'

type Props = {
  values: number[]
  onChange: (values: number[]) => void
  locale?: LocaleDef
}

const ProductMaterial: FC<Props> = ({
  values = [],
  locale = 'vi',
  onChange,
}) => {
  const { data: productMaterialList } = useProductMaterial({
    page: 1,
    pageSize: 1000,
    locale,
  })

  return (
    <div className='flex flex-wrap gap-4 gap-x-8'>
      {productMaterialList?.data.map((item) => (
        <div key={item.id} className='flex items-center gap-2'>
          <Checkbox
            id={item.documentId.toString()}
            checked={values.includes(item.id)}
            onCheckedChange={(checked) => {
              return checked
                ? onChange([...values, item.id])
                : onChange(values.filter((value) => value !== item.id))
            }}
          />
          <Label htmlFor={item.documentId.toString()} className='font-normal'>
            {item.name}
          </Label>
        </div>
      ))}
    </div>
  )
}

export default ProductMaterial
