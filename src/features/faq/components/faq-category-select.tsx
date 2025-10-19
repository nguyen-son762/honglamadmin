import { FC, Fragment, useMemo } from 'react'
import { PopoverClose } from '@radix-ui/react-popover'
import { IconCheck } from '@tabler/icons-react'
import { LocaleDef } from '@/types/app.type'
import EmptyImg from '@/assets/images/empty.png'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { useFaqCategory } from '@/features/faq/hooks/use-faq-category'
import { FaqCategoryDef } from '@/features/faq/types/faq-category.type'

type Props = {
  value?: FaqCategoryDef
  width?: number
  placeholder?: string
  disable?: boolean
  onChange: (value?: FaqCategoryDef) => void
  locale?: LocaleDef
  currentDocumentId?: string
  isGetAll?: boolean
}

const FaqCategorySelect: FC<Props> = ({
  value,
  locale = 'vi',
  currentDocumentId,
  isGetAll = false,
  onChange,
}) => {
  const { data } = useFaqCategory({
    page: 1,
    pageSize: 1000,
    locale,
    isGetAll,
  })
  const faqList =
    data?.data.filter((item) => item.documentId !== currentDocumentId) || []
  const parentList = faqList.filter((item) => !item.parent)
  const result = useMemo(() => {
    return parentList.map((item) => {
      return {
        ...item,
        children: faqList.filter((child) => child.parent?.id === item.id),
      }
    })
  }, [parentList])

  const handleChoose = (value: FaqCategoryDef) => {
    onChange(value)
  }
  return (
    <Popover>
      <PopoverTrigger className='w-full' asChild>
        <Button
          variant='outline'
          className='items-center justify-between pr-2 pl-3'
        >
          {value?.title || 'Chọn danh mục'}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className='min-h-[200px] w-[var(--radix-popover-trigger-width)] p-0'
        align='start'
      >
        <div className='py-2'>
          {!result.length && (
            <div className='pt-4'>
              <div className='flex justify-center'>
                <img className='h-14 w-14' src={EmptyImg} alt='EmptyImg' />
              </div>
              <div className='py-4 text-center text-sm text-gray-600'>
                Không tìm thấy dữ liệu
              </div>
            </div>
          )}
          {result.map((item) => {
            return (
              <Fragment key={item.documentId}>
                <PopoverClose className='flex w-full items-center justify-between'>
                  <div className='w-full'>
                    <div
                      className='hover:bg-muted flex w-full items-center space-x-3 rounded-sm px-2 py-1.5 transition-all'
                      onClick={() => {
                        handleChoose(item)
                      }}
                    >
                      <p className='line-clamp-2 flex-1 cursor-pointer text-left text-sm font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70'>
                        {item.title}
                      </p>
                      {value?.documentId === item.documentId && (
                        <IconCheck size={20} />
                      )}
                    </div>
                  </div>
                </PopoverClose>
                {item.children.map((item) => {
                  return (
                    <PopoverClose
                      key={item.documentId}
                      className='flex w-full items-center justify-between'
                    >
                      <div className='ml-4 w-full'>
                        <div
                          className='hover:bg-muted flex w-full items-center space-x-3 rounded-sm px-2 py-1.5 transition-all'
                          onClick={() => {
                            handleChoose(item)
                          }}
                        >
                          <p className='line-clamp-2 flex-1 cursor-pointer text-left text-sm peer-disabled:cursor-not-allowed peer-disabled:opacity-70'>
                            {item.title}
                          </p>
                          {value?.documentId === item.documentId && (
                            <IconCheck size={20} />
                          )}
                        </div>
                      </div>
                    </PopoverClose>
                  )
                })}
              </Fragment>
            )
          })}
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default FaqCategorySelect
