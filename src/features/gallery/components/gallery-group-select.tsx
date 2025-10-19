import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import MultipleSelectCustom from '@/components/shared/multiple-select-custom'
import { useGalleryGroup } from '@/features/gallery/hooks/use-gallery-group'
import { GalleryGroupDef } from '@/features/gallery/types/gallery-group.type'

type Props = {
  values: GalleryGroupDef[]
  onChange: (values: GalleryGroupDef[]) => void
  locale?: LocaleDef
}

const GalleryGroupSelect: FC<Props> = ({ values, locale = 'vi', onChange }) => {
  const { data: galleryGroupList, isPending } = useGalleryGroup({
    page: 1,
    pageSize: 1000,
    locale,
  })
  return (
    <MultipleSelectCustom
      primaryField='documentId'
      displayFields={['title']}
      buttonLabel={'Chọn nhóm'}
      align='start'
      values={values}
      data={galleryGroupList?.data || []}
      hasMore={false}
      isLoading={isPending}
      isEmpty={!galleryGroupList?.data.length}
      onSubmit={onChange}
    />
  )
}

export default GalleryGroupSelect
