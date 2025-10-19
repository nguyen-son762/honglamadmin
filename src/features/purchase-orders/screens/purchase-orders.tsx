import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { ColumnDef } from '@tanstack/react-table'
import { IconEdit, IconTrash } from '@tabler/icons-react'
import { Route } from '@/routes/_authenticated/orders/index'
import { LocaleDef } from '@/types/app.type'
import { formatCurrency } from '@/lib/utils'
import { formatDateVi } from '@/utils/date'
import { DatetimePattern } from '@/constants/date.constants'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Main } from '@/components/layout/main'
import { DataTable } from '@/components/shared/data-table'
import { DataTableColumnHeader } from '@/components/shared/data-table-column-header'
import { DatePicker } from '@/components/shared/date-picker'
import SelectOrderStatus from '../components/select-order-status'
import SelectPaymentMethod from '../components/select-payment-method'
import {
  usePurchaseOrders,
  useRemovePurchaseOrder,
} from '../hooks/use-purchase-orders'
import { PurchaseOrderDef } from '../types/purchase-orders.type'

function PurchaseOrders() {
  const { pagination, updatePagination } = usePaginationLocal()
  const navigate = useNavigate()
  const search = Route.useSearch()

  const {
    mutateAsync: mutateRemovePurchaseOrder,
    // isSuccess,
    // isPending: isPendingRemovePurchaseOrder,
  } = useRemovePurchaseOrder()

  const { data, isPending } = usePurchaseOrders({
    page: pagination.page,
    pageSize: pagination.pageSize,
    order_code: search.order_code,
    customer_name: search.customer_name,
    customer_phone: search.customer_phone,
    customer_email: search.customer_email,
    customer_address: search.customer_address,
    createdAt: search.createdAt,
    paymentMethod: search.paymentMethod,
    orderStatus: search.orderStatus,
  })

  const handleRemove = async (post: PurchaseOrderDef, locale?: LocaleDef) => {
    await mutateRemovePurchaseOrder({ documentId: post.documentId, locale })
  }

  const columns: ColumnDef<PurchaseOrderDef>[] = [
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
      accessorKey: 'orderCode',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Mã đơn' />
      ),
      cell: ({ row }) => {
        return (
          <Link
            to='/orders/update/$id'
            params={{
              id: row.original.documentId,
            }}
            className='text-blue-600'
          >
            {row.original.orderCode}
          </Link>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },

    {
      accessorKey: 'createdAt',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Ngày mua' />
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
      accessorKey: 'voucherApply',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Sản phẩm' />
      ),
      cell: ({ row }) => {
        return (
          <div className='flex flex-col'>
            {row.original.orderItems.map((item, index) => {
              return (
                <div key={item.productName + index} className='flex gap-2'>
                  <div>{index + 1}.</div>
                  <div className='flex flex-col'>
                    <div>{item.productName}</div>

                    <div className='text-muted-foreground'>
                      KL: {item.productVariant}, SL: {item.quantity}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'customerName',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Người nhận' />
      ),
      cell: ({ row }) => {
        return (
          <div className='flex flex-col space-x-2'>
            <p>{row.original.customerName}</p>
            <p>{row.original.customerPhone}</p>
            <p>{row.original.customerEmail}</p>
            <p>
              {(row.original.customerAddress
                ? row.original.customerAddress
                : '') +
                ' ' +
                (row.original.customerWard ? row.original.customerWard : '') +
                ' ' +
                (row.original.customerCity ? row.original.customerCity : '')}
            </p>
          </div>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'totalAmount',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Tổng tiền' />
      ),
      cell: ({ row }) => {
        return (
          <div>
            {row.original.totalAmount
              ? formatCurrency(
                  +row.original.totalAmount +
                    +row.original.taxAmount -
                    +row.original.discountAmount
                )
              : null}
          </div>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'isPaid',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Trạng thái thanh toán' />
      ),
      cell: ({ row }) => {
        return row.original.isPaid ? (
          <div className='text-[#28a745]'>Đã thanh toán</div>
        ) : (
          <div className='text-[#ffc107]'>Chưa thanh toán</div>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },

    {
      accessorKey: 'orderStatus',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Trạng thái xử lý' />
      ),
      cell: ({ row }) => {
        return <div>{row.original.orderStatus?.name}</div>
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
                  to: '/orders/update/$id',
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

  const [text, setText] = useState({
    order_code: search.order_code || '',
    customer_name: search.customer_name || '',
    customer_phone: search.customer_phone || '',
    customer_email: search.customer_email || '',
    customer_address: search.customer_address || '',
  })
  const [createdAt, setCreatedAt] = useState<Date | undefined>(
    search.createdAt ? new Date(search.createdAt) : undefined
  )
  const [paymentMethod, setPaymentMethod] = useState<string>(
    search.paymentMethod || ''
  )
  const [orderStatus, setOrderStatus] = useState<string>(
    search.orderStatus || ''
  )

  const timer = useRef<NodeJS.Timeout | undefined>(undefined)

  const handleSearch = (searchParams: any) => {
    navigate({
      to: '.',
      search: (prev: any) => ({
        ...prev,
        ...searchParams,
        page: 1, // Reset page về 1 khi search
      }),
    })
  }

  useEffect(() => {
    return () => {
      clearTimeout(timer.current)
    }
  }, [])

  // Khởi tạo search text từ URL params khi component mount
  useEffect(() => {
    setText({
      order_code: search.order_code || '',
      customer_name: search.customer_name || '',
      customer_phone: search.customer_phone || '',
      customer_email: search.customer_email || '',
      customer_address: search.customer_address || '',
    })
    setCreatedAt(search.createdAt ? new Date(search.createdAt) : undefined)
    setPaymentMethod(search.paymentMethod || '')
    setOrderStatus(search.orderStatus || '')
  }, [search])

  const handleChangeInput = (field: string, value: string) => {
    setText({ ...text, [field]: value })
    clearTimeout(timer.current)

    timer.current = setTimeout(() => {
      handleSearch({ [field]: value.trim() || undefined })
    }, 800)
  }

  const handleDateChange = (value: Date | undefined) => {
    setCreatedAt(value)
    handleSearch({ createdAt: value?.toISOString() || undefined })
  }

  const handlePaymentMethodChange = (value: string) => {
    setPaymentMethod(value)
    handleSearch({ paymentMethod: value || undefined })
  }

  const handleOrderStatusChange = (value: string) => {
    setOrderStatus(value)
    handleSearch({ orderStatus: value || undefined })
  }

  const handleReset = () => {
    // Kiểm tra xem các bộ lọc có đang ở trạng thái ban đầu không
    const isDefaultState =
      text.order_code === '' &&
      text.customer_name === '' &&
      text.customer_phone === '' &&
      text.customer_email === '' &&
      text.customer_address === '' &&
      createdAt === undefined &&
      paymentMethod === '' &&
      orderStatus === ''

    // Nếu đã ở trạng thái ban đầu thì return luôn
    if (isDefaultState) {
      return
    }

    setText({
      order_code: '',
      customer_name: '',
      customer_phone: '',
      customer_email: '',
      customer_address: '',
    })
    setCreatedAt(undefined)
    setPaymentMethod('')
    setOrderStatus('')

    // Xóa hết search params trên URL
    navigate({
      to: '.',
      search: {},
    })
  }

  return (
    <Main>
      <h3>Danh sách đơn hàng</h3>
      <div className='my-2 flex items-baseline justify-between'>
        <div className='my-2 flex flex-wrap items-center justify-start gap-2'>
          <Input
            placeholder='Mã đơn hàng'
            className='w-36'
            value={text.order_code}
            onChange={(e) => handleChangeInput('order_code', e.target.value)}
          />
          <Input
            placeholder='Tên khách hàng'
            className='w-56'
            value={text.customer_name}
            onChange={(e) => handleChangeInput('customer_name', e.target.value)}
          />
          <Input
            placeholder='Số điện thoại'
            className='w-36'
            value={text.customer_phone}
            onChange={(e) =>
              handleChangeInput('customer_phone', e.target.value)
            }
          />
          <Input
            placeholder='Email'
            className='w-56'
            value={text.customer_email}
            onChange={(e) =>
              handleChangeInput('customer_email', e.target.value)
            }
          />
          <Input
            placeholder='Địa chỉ'
            className='w-56'
            value={text.customer_address}
            onChange={(e) =>
              handleChangeInput('customer_address', e.target.value)
            }
          />
          <DatePicker
            className='w-36'
            placeholder='Ngày mua'
            date={createdAt}
            onChange={handleDateChange}
          />
          <SelectPaymentMethod
            value={paymentMethod}
            onChange={handlePaymentMethodChange}
          />
          <SelectOrderStatus
            value={orderStatus}
            onChange={handleOrderStatusChange}
          />
        </div>
        <Button onClick={handleReset}>Đặt lại</Button>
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

export default PurchaseOrders
