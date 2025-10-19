import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import MultipleSelectCustom from '@/components/shared/multiple-select-custom'
import { useFaqGroup } from '@/features/faq/hooks/use-faq-group'
import { FaqGroupDef } from '@/features/faq/types/faq-group.type'

type Props = {
  values: FaqGroupDef[]
  onChange: (values: FaqGroupDef[]) => void
  locale?: LocaleDef
}

const FaqGroupSelect: FC<Props> = ({ values, locale = 'vi', onChange }) => {
  const { data: faqGroupList, isPending } = useFaqGroup({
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
      data={faqGroupList?.data || []}
      hasMore={false}
      isLoading={isPending}
      isEmpty={!faqGroupList?.data.length}
      onSubmit={onChange}
    />
  )
}

export default FaqGroupSelect
