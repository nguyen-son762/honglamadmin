import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import SelectCustom from '@/components/shared/select-custom'
import { useFaqCategory } from '@/features/faq/hooks/use-faq-category'
import { FaqCategoryDef } from '@/features/faq/types/faq-category.type'

type Props = {
  value?: FaqCategoryDef
  width?: number
  placeholder?: string
  disable?: boolean
  onChange: (value?: FaqCategoryDef) => void
  locale?: LocaleDef
  exceptDocumentId?: string
}

const FaqCategorySingleSelect: FC<Props> = ({
  value,
  locale = 'vi',
  exceptDocumentId,
  onChange,
}) => {
  const { data, isPending } = useFaqCategory({
    page: 1,
    pageSize: 1000,
    locale,
  })
  const list =
    data?.data.filter((item) => item.documentId !== exceptDocumentId) || []
  return (
    <SelectCustom
      value={value}
      data={list}
      primaryField='id'
      displayFields={['title']}
      buttonLabel='Chọn danh mục'
      isLoading={isPending}
      hasMore={false}
      isEmpty={list.length === 0}
      onChange={onChange}
    />
  )
}

export default FaqCategorySingleSelect
