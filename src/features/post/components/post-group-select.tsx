import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import MultipleSelectCustom from '@/components/shared/multiple-select-custom'
import { usePostGroup } from '@/features/post/hooks/use-post-group'
import { PostGroupDef } from '@/features/post/types/post-group.type'

type Props = {
  values: PostGroupDef[]
  onChange: (values: PostGroupDef[]) => void
  locale?: LocaleDef
}

const PostGroupSelect: FC<Props> = ({ values, locale = 'vi', onChange }) => {
  const { data: postGroupList, isPending } = usePostGroup({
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
      data={postGroupList?.data || []}
      hasMore={false}
      isLoading={isPending}
      isEmpty={!postGroupList?.data.length}
      onSubmit={onChange}
    />
  )
}

export default PostGroupSelect
