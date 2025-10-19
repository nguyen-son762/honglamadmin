import { format } from 'date-fns'
import { ColumnDef } from '@tanstack/react-table'
import { formatCurrency } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { DataTableColumnHeader } from '@/components/shared/data-table-column-header'
import { IVoucher } from '../interfaces/voucher'
import ButtonEditVoucher from './edit'

export const columns: ColumnDef<IVoucher>[] = [
  {
    accessorKey: 'code',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Mã Voucher' />
    ),
    cell: ({ row }) => {
      return <div>{row.original.code}</div>
    },
  },
  {
    accessorKey: 'title',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Tiêu đề' />
    ),
    cell: ({ row }) => {
      return <div>{row.original.title}</div>
    },
  },
  {
    accessorKey: 'discountType',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Loại giảm giá' />
    ),
    cell: ({ row }) => {
      return (
        <div>
          {row.original.discountType === 'PERCENT' ? '% đơn hàng' : 'Số tiền'}
        </div>
      )
    },
  },
  {
    accessorKey: 'discountValue',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Giảm giá' />
    ),
    cell: ({ row }) => {
      return (
        <div>
          {row.original.discountValue}
          {row.original.discountType === 'PERCENT' ? '%' : 'đ'}
        </div>
      )
    },
  },
  {
    accessorKey: 'maxDiscountAmount',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Giảm giá tối đa' />
    ),
    cell: ({ row }) => {
      return <div>{formatCurrency(row.original.maxDiscountAmount)}</div>
    },
  },
  {
    accessorKey: 'startDate',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Ngày bắt đầu' />
    ),
    cell: ({ row }) => {
      return (
        <div>
          {row.original?.startDate &&
            format(new Date(row.original.startDate), 'dd/MM/yyyy')}
        </div>
      )
    },
  },
  {
    accessorKey: 'endDate',
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title='Ngày kết thúc' />
    ),
    cell: ({ row }) => {
      return (
        <div>
          {row.original?.endDate &&
            format(new Date(row.original.endDate), 'dd/MM/yyyy')}
        </div>
      )
    },
  },
  {
    id: 'isActive',
    header: 'Status',
    cell: ({ row }) => {
      return (
        <div>
          <Badge variant={row.original.isActive ? 'success' : 'destructive'}>
            {row.original.isActive ? 'Hoạt động' : 'Đã tắt'}
          </Badge>
        </div>
      )
    },
  },
  {
    accessorKey: 'action',
    header: 'Action',
    cell: ({ row }) => {
      return (
        <div className='inline-flex items-center justify-center gap-2'>
          <ButtonEditVoucher row={row.original} />
        </div>
      )
    },
  },
]
