import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import SelectCustom from '@/components/shared/select-custom'
import { usePostCategory } from '@/features/post/hooks/use-post-category'
import { PostCategoryDef } from '@/features/post/types/post-category.type'

type Props = {
  value?: PostCategoryDef
  width?: number
  placeholder?: string
  disable?: boolean
  onChange: (value?: PostCategoryDef) => void
  locale?: LocaleDef
  exceptDocumentId?: string
}

const PostCategorySingleSelect: FC<Props> = ({
  value,
  locale = 'vi',
  exceptDocumentId,
  onChange,
}) => {
  const { data, isPending } = usePostCategory({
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

export default PostCategorySingleSelect
