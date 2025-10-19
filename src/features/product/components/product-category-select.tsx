import { FC, Fragment } from 'react'
import { PopoverClose } from '@radix-ui/react-popover'
import { IconCheck } from '@tabler/icons-react'
import { LocaleDef } from '@/types/app.type'
import EmptyImg from '@/assets/images/empty.png'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { useProductCategory } from '../hooks/use-product-category'
import { ProductCategoryDef } from '../types/product-category.type'

type Props = {
  value?: ProductCategoryDef
  width?: number
  placeholder?: string
  disable?: boolean
  onChange: (value?: ProductCategoryDef) => void
  locale?: LocaleDef
  isGetAll?: boolean
  className?: string
}

const ProductCategorySelect: FC<Props> = ({
  value,
  locale = 'vi',
  isGetAll = false,
  onChange,
  className,
}) => {
  const { data: productCategoryList } = useProductCategory({
    page: 1,
    pageSize: 1000,
    locale,
    isGetAll,
  })

  const handleChoose = (value: ProductCategoryDef) => {
    onChange(value)
  }
  return (
    <Popover>
      <PopoverTrigger className={cn('w-full', className)} asChild>
        <Button
          variant='outline'
          className={`items-center justify-between pr-2 pl-3 ${!value?.name ? 'text-gray-500' : ''}`}
        >
          {value?.name || 'Tất cả danh mục'}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className='min-h-[200px] w-[var(--radix-popover-trigger-width)] p-0'
        align='start'
      >
        <div className='py-2'>
          {!productCategoryList?.data.length && (
            <div className='pt-4'>
              <div className='flex justify-center'>
                <img className='h-14 w-14' src={EmptyImg} alt='EmptyImg' />
              </div>
              <div className='py-4 text-center text-sm text-gray-600'>
                Không tìm thấy dữ liệu
              </div>
            </div>
          )}
          {productCategoryList?.data && (
            <PopoverClose className='flex w-full items-center justify-between'>
              <div className='w-full'>
                <div
                  className='hover:bg-muted flex w-full items-center space-x-3 rounded-sm px-2 py-1.5 transition-all'
                  onClick={() => {
                    handleChoose(undefined as any)
                  }}
                >
                  <p className='line-clamp-2 flex-1 cursor-pointer text-left text-sm font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70'>
                    Tất cả danh mục
                  </p>
                  {value === undefined && <IconCheck size={20} />}
                </div>
              </div>
            </PopoverClose>
          )}
          {productCategoryList?.data
            .filter((item) => !item.parent)
            .map((productCategory) => {
              return (
                <Fragment key={productCategory.documentId}>
                  <PopoverClose className='flex w-full items-center justify-between'>
                    <div className='w-full'>
                      <div
                        className='hover:bg-muted flex w-full items-center space-x-3 rounded-sm px-2 py-1.5 transition-all'
                        onClick={() => {
                          handleChoose(productCategory)
                        }}
                      >
                        <p className='line-clamp-2 flex-1 cursor-pointer text-left text-sm font-medium peer-disabled:cursor-not-allowed peer-disabled:opacity-70'>
                          {productCategory.name}
                        </p>
                        {value?.documentId === productCategory.documentId && (
                          <IconCheck size={20} />
                        )}
                      </div>
                    </div>
                  </PopoverClose>
                  {productCategory?.children?.map((item) => {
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
                              {item.name}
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

export default ProductCategorySelect
