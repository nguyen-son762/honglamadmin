import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import SelectCustom from '@/components/shared/select-custom'
import { useGalleryCategory } from '@/features/gallery/hooks/use-gallery-category'
import { GalleryCategoryDef } from '@/features/gallery/types/gallery-category.type'

type Props = {
  value?: GalleryCategoryDef
  width?: number
  placeholder?: string
  disable?: boolean
  onChange: (value?: GalleryCategoryDef) => void
  locale?: LocaleDef
  exceptDocumentId?: string
}

const GalleryCategorySingleSelect: FC<Props> = ({
  value,
  locale = 'vi',
  exceptDocumentId,
  onChange,
}) => {
  const { data, isPending } = useGalleryCategory({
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

export default GalleryCategorySingleSelect
