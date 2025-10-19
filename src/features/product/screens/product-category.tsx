import { Link, useNavigate } from '@tanstack/react-router'
import { ColumnDef } from '@tanstack/react-table'
import { LocaleDef } from '@/types/app.type'
import { Plus } from 'lucide-react'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Main } from '@/components/layout/main'
import CellActionLocale from '@/components/shared/cell-action-locale'
import { DataTable } from '@/components/shared/data-table'
import { DataTableColumnHeader } from '@/components/shared/data-table-column-header'
import {
  useProductCategory,
  useRemoveProductCategory,
} from '../hooks/use-product-category'
import { ProductCategoryDef } from '../types/product-category.type'

function ProductCategory() {
  const navigate = useNavigate()
  const { pagination, updatePagination } = usePaginationLocal()

  const {
    mutateAsync: mutateRemoveProductCategory,
    isSuccess,
    isPending: isPendingRemoveProductCategory,
  } = useRemoveProductCategory()
  const { data, isPending } = useProductCategory({
    page: pagination.page,
    pageSize: pagination.pageSize,
    locale: 'vi',
    isGetAll: true,
  })
  const handleRemove = async (
    productCategory: ProductCategoryDef,
    locale?: LocaleDef
  ) => {
    await mutateRemoveProductCategory({
      documentId: productCategory.documentId,
      locale,
    })
  }

  const columns: ColumnDef<ProductCategoryDef>[] = [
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
      accessorKey: 'title',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Tiêu đề' />
      ),
      cell: ({ row }) => {
        return (
          <Link
            to='/product/category/update/$id'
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
      accessorKey: 'status',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Trạng thái' />
      ),
      cell: ({ row }) => {
        return (
          <div className='flex space-x-2'>
            {row.original.isPublic ? 'Hiển thị' : 'Ẩn'}
          </div>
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
                to: '/product/category/update/$id',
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
                to: '/product/category/update/$id',
                params: {
                  id: row.original.documentId,
                },
              })
            }}
            loading={isPendingRemoveProductCategory}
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

  return (
    <Main>
      <div className='mb-2 flex items-center justify-between'>
        <h3>Danh mục</h3>
        <Link to='/product/category/create'>
          <Button>
            <Plus />
            Thêm danh mục
          </Button>
        </Link>
      </div>
      <DataTable
        loading={isPending}
        data={data?.data ?? []}
        updatePagination={updatePagination}
        columns={columns}
        totalPage={data?.meta.pagination.pageCount}
      />
    </Main>
  )
}

export default ProductCategory
