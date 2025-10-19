import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import MultipleSelectCustom from '@/components/shared/multiple-select-custom'
import { useProductGroup } from '../hooks/use-product-group'
import { ProductGroupDef } from '../types/product-group.type'

type Props = {
  values: ProductGroupDef[]
  onChange: (values: ProductGroupDef[]) => void
  locale?: LocaleDef
}

const ProductGroupSelect: FC<Props> = ({ values, locale = 'vi', onChange }) => {
  const { data: productGroupList, isPending } = useProductGroup({
    page: 1,
    pageSize: 1000,
    locale,
  })
  return (
    <MultipleSelectCustom
      primaryField='documentId'
      displayFields={['name']}
      buttonLabel={'Chọn nhóm'}
      align='start'
      values={values}
      data={productGroupList?.data || []}
      hasMore={false}
      isLoading={isPending}
      isEmpty={!productGroupList?.data.length}
      onSubmit={onChange}
    />
  )
}

export default ProductGroupSelect
