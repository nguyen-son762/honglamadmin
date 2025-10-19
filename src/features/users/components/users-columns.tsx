import { parseISO, format } from 'date-fns'
import { ColumnDef } from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Checkbox } from '@/components/ui/checkbox'
import { User } from '../helpers/schema'
import { DataTableColumnHeader } from './data-table-column-header'
import { DataTableRowActions } from './data-table-row-actions'

export const columns: ColumnDef<User>[] = [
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
    accessorKey: 'username',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Tài khoản' />
    ),
    cell: ({ row }) => {
      return <div className='flex space-x-2'>{row.original.username}</div>
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'fullname',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Họ tên' />
    ),
    cell: ({ row }) => {
      return (
        <div className='flex flex-col gap-2'>
          <div className='flex space-x-2'>{row.original.fullname}</div>
          <div className='text-muted-foreground flex space-x-2 italic'>
            {row.original.documentId}
          </div>
        </div>
      )
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'lienhe',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Email - Điện thoại' />
    ),
    cell: ({ row }) => {
      return (
        <div className='flex flex-col space-x-2'>
          <div>{row.original.email}</div>
          <div>{row.original.phoneNumber}</div>
        </div>
      )
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'address',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Địa chỉ' />
    ),
    cell: ({ row }) => {
      return <div className='flex space-x-2'>{row.original.address}</div>
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'birthday',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Ngày sinh' />
    ),
    cell: ({ row }) => {
      return (
        <div className='flex space-x-2'>
          {row?.original?.birthday &&
            format(parseISO(row.original.birthday), 'dd/MM/yyyy')}
        </div>
      )
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'createdAt',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='CreatedAt' />
    ),
    cell: ({ row }) => {
      return (
        <div className='flex space-x-2'>
          {format(parseISO(row.original.createdAt), 'dd/MM/yyyy')}
        </div>
      )
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'blocked',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Khoá tài khoản' />
    ),
    cell: ({ row }) => {
      return (
        <div className='flex justify-center'>
          <Badge
            variant='secondary'
            className={cn(
              'text-white',
              row.original.blocked ? 'bg-red-600' : 'bg-green-800'
            )}
          >
            {row.original.blocked ? 'Tạm khoá' : 'Hoạt động'}
          </Badge>
        </div>
      )
    },
    enableSorting: false,
    enableHiding: false,
  },
  {
    id: 'actions',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Action' />
    ),
    cell: DataTableRowActions,
  },
]
