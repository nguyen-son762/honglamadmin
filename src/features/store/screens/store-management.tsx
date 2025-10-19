import { Link, useNavigate } from '@tanstack/react-router'
import { ColumnDef } from '@tanstack/react-table'
import { IconEdit, IconTrash } from '@tabler/icons-react'
import { LocaleDef } from '@/types/app.type'
import { Plus } from 'lucide-react'
import { formatDateVi } from '@/utils/date'
import { DatetimePattern } from '@/constants/date.constants'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Main } from '@/components/layout/main'
import { DataTable } from '@/components/shared/data-table'
import { DataTableColumnHeader } from '@/components/shared/data-table-column-header'
import { useRemoveStore, useStores } from '../hooks/use-store'
import { StoreDef } from '../types/stores.type'

function StoreManagement() {
  const { pagination, updatePagination } = usePaginationLocal()
  const navigate = useNavigate()

  const {
    mutateAsync: mutateRemoveStore,
    // isSuccess,
    // isPending: isPendingRemovePurchaseOrder,
  } = useRemoveStore()

  const { data, isPending } = useStores({
    page: pagination.page,
    pageSize: pagination.pageSize,
  })

  const handleRemove = async (post: StoreDef, locale?: LocaleDef) => {
    await mutateRemoveStore({ documentId: post.documentId, locale })
  }

  const columns: ColumnDef<StoreDef>[] = [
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
        <DataTableColumnHeader column={column} title='Cửa hàng' />
      ),
      cell: ({ row }) => {
        return (
          <Link
            to='/store/update/$id'
            params={{
              id: row.original.documentId,
            }}
            className='text-blue-600'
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
      accessorKey: 'totalView',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Lượt xem' />
      ),
      cell: ({ row }) => {
        return <div>{row.original.totalView || 0}</div>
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
          <div>
            {row.original.isPublic ? (
              <div className='text-[#28a745]'>Hiển thị</div>
            ) : (
              <div className='text-[#ffc107]'>Ẩn</div>
            )}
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
          <div className='flex gap-2'>
            <Button
              variant='outline'
              onClick={() => {
                navigate({
                  to: '/store/update/$id',
                  params: {
                    id: row.original.documentId,
                  },
                })
              }}
            >
              <IconEdit className='cursor-pointer text-blue-500' />
            </Button>
            <Button
              variant='outline'
              onClick={() => {
                handleRemove(row.original)
              }}
            >
              <IconTrash className='cursor-pointer text-red-600' />
            </Button>
          </div>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
  ]

  return (
    <Main>
      <div className='mb-2 flex items-center justify-between'>
        <h3>Cửa hàng</h3>
        <Link to='/store/create'>
          <Button>
            <Plus />
            Thêm cửa hàng
          </Button>
        </Link>
      </div>
      <DataTable
        pagination={pagination}
        updatePagination={updatePagination}
        loading={isPending}
        data={data?.data || []}
        columns={columns}
        totalPage={1}
      />
    </Main>
  )
}

export default StoreManagement
