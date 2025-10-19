import { FC } from 'react'
import SelectCustom from '@/components/shared/select-custom'
import { useGetInfinityProductVariant } from '@/features/product/hooks/use-product-variant'
import { ProductVariantDef } from '@/features/product/types/product.type'

type Props = {
  value?: ProductVariantDef
  width?: number
  placeholder?: string
  disable?: boolean
  onChange: (value?: ProductVariantDef) => void
  productId?: number
}

const ProductVariantSelect: FC<Props> = ({ value, productId, onChange }) => {
  const {
    productVariantList,
    fetchNextPage,
    hasNextPage,
    isFetching,
    isEmpty,
    onSearch,
  } = useGetInfinityProductVariant('vi', productId)
  return (
    <SelectCustom
      value={value}
      width={240}
      data={productVariantList}
      primaryField='documentId'
      displayFields={['name']}
      buttonLabel='Chọn biến thể sản phẩm'
      isLoading={isFetching}
      hasMore={hasNextPage}
      isEmpty={isEmpty}
      loadMore={fetchNextPage}
      onSearch={onSearch}
      onChange={onChange}
    />
  )
}

export default ProductVariantSelect
