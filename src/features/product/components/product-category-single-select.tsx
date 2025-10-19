import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import SelectCustom from '@/components/shared/select-custom'
import { useProductCategory } from '../hooks/use-product-category'
import { ProductCategoryDef } from '../types/product-category.type'

type Props = {
  value?: ProductCategoryDef
  width?: number
  placeholder?: string
  disable?: boolean
  onChange: (value?: ProductCategoryDef) => void
  locale?: LocaleDef
}

const ProductCategorySingleSelect: FC<Props> = ({
  value,
  locale = 'vi',
  onChange,
}) => {
  const { data, isPending } = useProductCategory({
    page: 1,
    pageSize: 1000,
    locale,
    isGetAll: true,
  })

  const options =
    data?.data.filter(
      (item) => item?.children?.length && item?.children?.length > 0
    ) || []

  return (
    <SelectCustom
      value={value}
      data={options}
      primaryField='id'
      displayFields={['name']}
      buttonLabel='Chọn danh mục'
      isLoading={isPending}
      hasMore={false}
      isEmpty={data?.data.length === 0}
      onChange={onChange}
    />
  )
}

export default ProductCategorySingleSelect
