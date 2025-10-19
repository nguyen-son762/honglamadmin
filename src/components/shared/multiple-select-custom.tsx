import { ReactNode, useEffect, useState } from 'react'
import { debounce, get } from 'lodash'
import { Search } from 'lucide-react'
import { Virtuoso } from 'react-virtuoso'
import EmptyImg from '@/assets/images/empty.png'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import SelectFooter from '@/components/shared/select-footer'

type Props<T> = {
  children?: ReactNode
  showSearch?: boolean
  values: T[]
  data: T[]
  buttonLabel?: string
  buttonPlaceHolder?: string
  hasMore?: boolean
  isLoading?: boolean
  align?: 'center' | 'end' | 'start' | undefined
  contentHeight?: number
  width?: number
  title?: ReactNode | string
  isResetAll?: boolean
  primaryField: string
  displayFields: string[]
  subDisplayField?: string
  isEmpty?: boolean
  onSearch?: (keyword: string) => void
  onSubmit: (values: T[]) => void
  onReset?: () => void
  loadMore?: () => void
}

const MultipleSelectCustom = <T,>({
  values,
  data,
  buttonLabel = 'Chọn',
  buttonPlaceHolder = 'Tìm kiếm',
  showSearch = false,
  hasMore = false,
  isLoading,
  children,
  align = 'start',
  contentHeight = 300,
  width = 360,
  title,
  isResetAll = false,
  primaryField,
  displayFields,
  subDisplayField,
  isEmpty,
  onSearch,
  loadMore,
  onSubmit,
}: Props<T>) => {
  const [selected, setSelected] = useState<T[]>(values)
  const [keywordLocal, setKeywordLocal] = useState('')

  const handleCheckboxChange = (value: T) => {
    setSelected(
      !selected.find((v) => get(v, primaryField) === get(value, primaryField))
        ? [...selected, value]
        : selected.filter(
            (item) => get(item, primaryField) !== get(value, primaryField)
          )
    )
  }

  const handleSearch = debounce((keyword: string) => {
    if (onSearch) {
      onSearch(keyword)
    }
  }, 1000)

  useEffect(() => {
    setSelected(values)
  }, [values])

  return (
    <Popover
      onOpenChange={() => {
        setSelected(values)
      }}
    >
      <PopoverTrigger asChild>
        {children ? (
          children
        ) : (
          <Button variant='outline' className='w-full justify-start px-2'>
            {values?.length === 0 && (
              <span className='font-normal text-gray-500'>{buttonLabel}</span>
            )}
            {values?.length > 0 && (
              <div className='inline-flex items-center gap-2'>
                <>
                  {values.length < 3 &&
                    values?.map((item, idx) => {
                      if (idx > 1) return
                      return (
                        <div
                          className='bg-secondary text-secondary-foreground hover:bg-secondary max-w-[160px] truncate rounded-md px-2.5 py-0.5 font-medium'
                          key={idx}
                        >
                          {displayFields.map((f) => {
                            return get(item, f) + ' '
                          })}
                        </div>
                      )
                    })}

                  {values?.length > 2 && (
                    <div className='bg-secondary text-secondary-foreground hover:bg-secondary rounded-md px-2.5 py-0.5 font-medium'>
                      {values.length} được chọn
                    </div>
                  )}
                </>
              </div>
            )}
          </Button>
        )}
      </PopoverTrigger>
      <PopoverContent
        style={{
          width,
        }}
        className='p-0'
        align={align}
      >
        <div>
          {showSearch && (
            <div>
              <Search
                className='text-muted-foreground absolute top-3 left-3'
                size={16}
              />
              <Input
                value={keywordLocal}
                onChange={(e) => {
                  setKeywordLocal(e.target.value)
                  handleSearch(e.target.value)
                }}
                placeholder={buttonPlaceHolder}
                className='h-10 rounded-none border-none pl-9 shadow-none focus-visible:ring-0'
              />
            </div>
          )}
          {title}
          <div className='max-h-max !overflow-auto border-t p-1'>
            {isEmpty && (
              <div>
                <div className='flex justify-center'>
                  <img className='h-14 w-14' src={EmptyImg} alt='EmptyImg' />
                </div>
                <div className='py-4 text-center text-sm text-gray-600'>
                  Không tìm thấy dữ liệu
                </div>
              </div>
            )}
            <div>
              <Virtuoso
                style={{ height: isEmpty ? 100 : contentHeight }}
                data={data}
                endReached={() => {
                  if (hasMore && loadMore && !isLoading) {
                    loadMore()
                  }
                }}
                increaseViewportBy={200}
                itemContent={(_, item) => {
                  return (
                    <div>
                      <div className='hover:bg-muted flex w-full items-center space-x-3 rounded-sm px-2 py-1 transition-all'>
                        <Checkbox
                          id={get(item, primaryField)}
                          onCheckedChange={() => handleCheckboxChange(item)}
                          checked={
                            !!selected.find(
                              (s) =>
                                get(s, primaryField) === get(item, primaryField)
                            )
                          }
                          className='cursor-pointer'
                        />
                        <label
                          htmlFor={get(item, primaryField)}
                          className='line-clamp-2 flex-1 cursor-pointer peer-disabled:cursor-not-allowed peer-disabled:opacity-70'
                        >
                          {displayFields.map((field, idx) => {
                            return (
                              <span key={idx} className='text-sm font-medium'>
                                {get(item, field)}{' '}
                              </span>
                            )
                          })}
                          {subDisplayField && (
                            <p className='text-xs text-gray-500'>
                              {get(item, subDisplayField)}
                            </p>
                          )}
                        </label>
                      </div>
                    </div>
                  )
                }}
                // components={{
                //   Footer: () =>
                //     isLoading ? (
                //       <CustomLoading />
                //     ) : isEmpty ? null : (
                //       <p className='pb-2 text-center text-xs text-gray-500'>
                //         Đã hiển thị tất cả dữ liệu
                //       </p>
                //     ),
                // }}
              />
            </div>
          </div>
        </div>
        <SelectFooter
          onSubmit={() => {
            onSubmit(selected)
          }}
          onReset={() => {
            if (isResetAll) {
              setSelected(data)
            } else {
              setSelected([])
            }
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export default MultipleSelectCustom
