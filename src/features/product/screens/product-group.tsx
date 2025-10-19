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
  useProductGroup,
  useRemoveProductGroup,
} from '../hooks/use-product-group'
import { ProductGroupDef } from '../types/product-group.type'

function ProductGroup() {
  const navigate = useNavigate()
  const { pagination, updatePagination } = usePaginationLocal()

  const {
    mutateAsync: mutateRemoveProductGroup,
    isSuccess,
    isPending: isPendingRemoveProductGroup,
  } = useRemoveProductGroup()
  const { data, isPending } = useProductGroup({
    page: pagination.page,
    pageSize: pagination.pageSize,
    locale: 'vi',
  })
  const handleRemove = async (
    productGroup: ProductGroupDef,
    locale?: LocaleDef
  ) => {
    await mutateRemoveProductGroup({
      documentId: productGroup.documentId,
      locale,
    })
  }

  const columns: ColumnDef<ProductGroupDef>[] = [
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
            to='/product/group/update/$id'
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
                to: '/product/group/update/$id',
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
                to: '/product/group/update/$id',
                params: {
                  id: row.original.documentId,
                },
              })
            }}
            loading={isPendingRemoveProductGroup}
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
        <h3>Nhóm sản phẩm</h3>
        <Link to='/product/group/create'>
          <Button>
            <Plus />
            Thêm nhóm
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

export default ProductGroup
