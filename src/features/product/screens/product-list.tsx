import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { ColumnDef } from '@tanstack/react-table'
import { Route } from '@/routes/_authenticated/product/index'
import { LocaleDef } from '@/types/app.type'
import { Plus } from 'lucide-react'
import { formatDateVi } from '@/utils/date'
import { DatetimePattern } from '@/constants/date.constants'
import usePagination from '@/hooks/use-pagination'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Main } from '@/components/layout/main'
import CellActionLocale from '@/components/shared/cell-action-locale'
import { DataTable } from '@/components/shared/data-table'
import { DataTableColumnHeader } from '@/components/shared/data-table-column-header'
import ProductCategorySelect from '../components/product-category-select'
import { useProduct, useRemoveProduct } from '../hooks/use-product'
import { useProductCategoryDetail } from '../hooks/use-product-category'
import { ProductCategoryDef } from '../types/product-category.type'
import { ProductDef } from '../types/product.type'

function ProductList() {
  const { pagination, updatePagination } = usePagination()
  const navigate = useNavigate()
  const search = Route.useSearch()
  const [category, setCategory] = useState<ProductCategoryDef>()

  const {
    mutateAsync: mutateRemoveProduct,
    isSuccess,
    isPending: isPendingRemoveProduct,
  } = useRemoveProduct()

  // Fetch category detail từ URL params
  const { data: categoryDetail } = useProductCategoryDetail(
    search.category,
    'vi'
  )

  const { data, isPending } = useProduct({
    page: pagination.page,
    pageSize: pagination.pageSize,
    category: search.category || category?.documentId,
    search: search.search,
  })

  const handleRemove = async (post: ProductDef, locale?: LocaleDef) => {
    await mutateRemoveProduct({ documentId: post.documentId, locale })
  }

  const handleCategoryChange = (selectedCategory?: ProductCategoryDef) => {
    setCategory(selectedCategory)
    // Reset về trang đầu tiên khi thay đổi category
    updatePagination({ page: 1 })

    // Cập nhật URL với category mới
    navigate({
      to: '.',
      search: (prev: any) => ({
        ...prev,
        category: selectedCategory?.documentId,
        page: 1, // Reset page về 1
      }),
    })
  }

  const columns: ColumnDef<ProductDef>[] = [
    {
      id: 'select',
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && 'indeterminate')
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label='Select all'
          className='translate-y-[2px]'
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label='Select row'
          className='translate-y-[2px]'
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'name',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Tiêu đề' />
      ),
      cell: ({ row }) => {
        return (
          <Link
            to='/product/update/$id'
            params={{
              id: row.original.documentId,
            }}
            className='flex space-x-2 text-blue-600'
          >
            {row.original.name}
          </Link>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },

    {
      accessorKey: 'createdAt',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Ngày đăng' />
      ),
      cell: ({ row }) => {
        return (
          <div>
            {formatDateVi(
              row.original.createdAt,
              DatetimePattern.DEFAULT_PATTERN
            )}
          </div>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'view',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Lượt xem' />
      ),
      cell: ({ row }) => {
        return <div className='flex space-x-2'>{row.original.totalView}</div>
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'orderNumber',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Thứ tự' />
      ),
      cell: ({ row }) => {
        return <div className='flex space-x-2'>{row.original.orderNumber}</div>
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'type',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='text-center'
          title='Trạng thái'
        />
      ),
      cell: ({ row }) => {
        return row.original.isPublic ? (
          <div className='text-center text-[#28a745]'>Hiển thị</div>
        ) : (
          <div className='text-center text-[#ffc107]'>Ẩn</div>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },

    {
      accessorKey: 'action',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='' />
      ),
      cell: ({ row }) => {
        return (
          <CellActionLocale
            onEditEn={() => {
              navigate({
                to: '/product/update/$id',
                params: {
                  id: row.original.documentId,
                },
                search: {
                  locale: 'en',
                },
              })
            }}
            isSuccess={isSuccess}
            onEditVi={() => {
              navigate({
                to: '/product/update/$id',
                params: {
                  id: row.original.documentId,
                },
              })
            }}
            loading={isPendingRemoveProduct}
            onRemoveEn={
              row.original.localizations[0]
                ? () => handleRemove(row.original, 'en')
                : undefined
            }
            onRemoveAll={() => {
              handleRemove(row.original)
            }}
          />
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
  ]

  const [inputValue, setInputValue] = useState('')

  const timer = useRef<NodeJS.Timeout | undefined>(undefined)

  const handleSearch = (text?: string) => {
    // Cập nhật URL với search text mới
    navigate({
      to: '.',
      search: (prev: any) => ({
        ...prev,
        search: text?.trim() || undefined,
        page: 1, // Reset page về 1 khi search
      }),
    })
  }

  useEffect(() => {
    return () => {
      clearTimeout(timer.current)
    }
  }, [])

  // Khởi tạo category từ URL params khi component mount
  useEffect(() => {
    if (search.category && categoryDetail) {
      setCategory(categoryDetail)
    }
  }, [search.category, categoryDetail])

  // Khởi tạo search text từ URL params khi component mount
  useEffect(() => {
    if (search.search) {
      setInputValue(search.search)
    }
  }, [search.search])

  const handleChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    if (e.target.value.trim() === inputValue.trim()) return
    clearTimeout(timer.current)

    timer.current = setTimeout(() => {
      handleSearch(e.target.value)
    }, 800)
  }

  return (
    <Main>
      <h3>Sản phẩm</h3>
      <div className='my-2 flex items-center justify-between'>
        <div className='flex w-1/2 gap-2'>
          <ProductCategorySelect
            value={category}
            onChange={handleCategoryChange}
            locale={'vi'}
            isGetAll
            className='w-56'
          />
          <Input
            className='max-w-[400px]'
            placeholder='Từ khoá tìm kiếm'
            value={inputValue}
            onChange={handleChangeInput}
          />
        </div>
        <Link to='/product/create'>
          <Button>
            <Plus />
            Thêm sản phẩm
          </Button>
        </Link>
      </div>
      <DataTable
        pagination={pagination}
        updatePagination={updatePagination}
        loading={isPending}
        data={data?.data || []}
        columns={columns}
        totalPage={data?.meta.pagination.pageCount}
      />
    </Main>
  )
}

export default ProductList
