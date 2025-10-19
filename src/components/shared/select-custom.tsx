import { ReactNode, useCallback, useState } from 'react'
import { PopoverClose } from '@radix-ui/react-popover'
import { IconX } from '@tabler/icons-react'
import { debounce, get } from 'lodash'
import { CheckIcon, ChevronDown, Search } from 'lucide-react'
import { Virtuoso } from 'react-virtuoso'
import EmptyImg from '@/assets/images/empty.png'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import CustomLoading from '@/components/shared/custom-loading'

type Props<T> = {
  children?: ReactNode
  showSearch?: boolean
  value?: T
  data: T[]
  displayFields: string[]
  subDisplayField?: string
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
  isEmpty?: boolean
  disable?: boolean
  onSearch?: (keyword: string) => void
  onChange: (value?: T) => void
  loadMore?: () => void
}

const SelectCustom = <T,>({
  value,
  data,
  buttonLabel = 'Chọn',
  buttonPlaceHolder = 'Tìm kiếm',
  showSearch = true,
  hasMore = false,
  isLoading,
  children,
  align = 'start',
  contentHeight = 300,
  width = 360,
  title,
  displayFields,
  subDisplayField,
  primaryField,
  disable,
  isEmpty = false,
  onSearch,
  loadMore,
  onChange,
}: Props<T>) => {
  const [keywordLocal, setKeywordLocal] = useState('')

  const handleSearch = useCallback(
    debounce((keyword: string) => {
      if (onSearch) {
        onSearch(keyword)
      }
    }, 1000),
    []
  )
  return (
    <Popover>
      <PopoverTrigger className='w-full' asChild>
        {children ? (
          children
        ) : (
          <Button
            variant='outline'
            className='items-center justify-between pr-2 pl-3'
            disabled={disable}
            style={{
              width: width || 'auto',
            }}
          >
            {value ? (
              <span className='truncate'>
                {displayFields.map((field, index) => {
                  return <span key={index}>{get(value, field)} </span>
                })}
              </span>
            ) : (
              <span className='font-normal text-gray-500'>{buttonLabel}</span>
            )}
            {value ? (
              <span
                onClick={(e) => {
                  e.stopPropagation()
                  e.preventDefault()
                  onChange()
                }}
                className='cursor-pointer'
              >
                <IconX className='text-gray-500' size={20} />
              </span>
            ) : (
              <span>
                <ChevronDown className='text-gray-500' size={18} />
              </span>
            )}
          </Button>
        )}
      </PopoverTrigger>
      <PopoverContent
        className='p-0'
        align={align}
        style={{
          width,
        }}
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
                className='hidden-scrollbar'
                increaseViewportBy={200}
                itemContent={(_, item) => {
                  return (
                    <PopoverClose className='flex w-full items-center justify-between'>
                      <div
                        className='hover:bg-muted flex w-full items-center space-x-3 rounded-sm px-2 py-1.5 transition-all'
                        onClick={() => {
                          onChange(item)
                        }}
                      >
                        <p className='line-clamp-2 flex-1 cursor-pointer text-left peer-disabled:cursor-not-allowed peer-disabled:opacity-70'>
                          {displayFields.map((field, index) => {
                            return (
                              <span className='text-sm font-medium' key={index}>
                                {get(item, field)}{' '}
                              </span>
                            )
                          })}
                          {subDisplayField && (
                            <span className='block text-xs text-gray-500'>
                              {get(item, subDisplayField)}
                            </span>
                          )}
                        </p>
                        {value &&
                          get(value, primaryField) ===
                            get(item, primaryField) && (
                            <CheckIcon size={18} className='text-gray-600' />
                          )}
                      </div>
                    </PopoverClose>
                  )
                }}
                components={{
                  Footer: () =>
                    isLoading ? (
                      <CustomLoading />
                    ) : isEmpty ? null : (
                      <p className='pb-2 text-center text-xs text-gray-500'>
                        Đã hiển thị tất cả dữ liệu
                      </p>
                    ),
                }}
              />
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default SelectCustom
