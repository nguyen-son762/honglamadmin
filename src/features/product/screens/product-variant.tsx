import { useState } from 'react'
import { ColumnDef } from '@tanstack/react-table'
import { formatCurrency } from '@/lib/utils'
import { formatCurrencyVi } from '@/utils/number'
import { useDebounce } from '@/hooks/use-debounce'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Main } from '@/components/layout/main'
import CellAction from '@/components/shared/cell-action'
import { DataTable } from '@/components/shared/data-table'
import { DataTableColumnHeader } from '@/components/shared/data-table-column-header'
import UpdateProductVariantSheet from '@/features/product/components/update-product-variant-sheet'
import { useGetProductVariants } from '@/features/product/hooks/use-product-variant'
import { ProductVariantDef } from '@/features/product/types/product.type'

function ProductVariantPage() {
  const [openUpdateSheet, setOpenUpdateSheet] = useState(false)
  const [selection, setSelection] = useState<ProductVariantDef>()
  const { pagination, updatePagination } = usePaginationLocal()
  const [search, setSearch] = useState('')
  const debouncedQuery = useDebounce(search, 500) // delay 500ms
  const { data, isPending } = useGetProductVariants({
    ...pagination,
    name: debouncedQuery.trim() || undefined,
    isGetAll: true,
  })

  const columns: ColumnDef<ProductVariantDef>[] = [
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
      accessorKey: 'stt',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='STT' />
      ),
      cell: ({ row }) => (
        <p>{(pagination.page - 1) * pagination.pageSize + row.index + 1}</p>
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'sku',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Mã SKU' />
      ),
      cell: ({ row }) => <p>{row.original.sku}</p>,
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'name',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Tên biến thể' />
      ),
      cell: ({ row }) => <p>{row.original.name}</p>,
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'price',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Giá' />
      ),
      cell: ({ row }) => <p>{formatCurrency(row.original.price)}</p>,
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'weight',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Khối lượng (g)' />
      ),
      cell: ({ row }) => <p>{formatCurrencyVi(row.original.weight)}</p>,
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'image',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Hình ảnh' />
      ),
      cell: ({ row }) => (
        <img
          src={row.original.thumbnail?.url || '-'}
          alt={row.original.name}
          className='h-20 w-20 rounded object-cover'
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'action',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='text-center'
          title='Thao tác'
        />
      ),
      cell: ({ row }) => {
        return (
          <CellAction
            onEdit={() => {
              setSelection(row.original)
              setOpenUpdateSheet(true)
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
        <h3>Biến thể sản phẩm</h3>
      </div>
      <div className='mb-3 max-w-[500px]'>
        <Input
          placeholder='Tìm kiếm theo tên biến thể'
          className='flex-1'
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <UpdateProductVariantSheet
        open={openUpdateSheet}
        onClose={() => {
          setOpenUpdateSheet(false)
          setSelection(undefined)
        }}
        selection={selection}
      />
      <DataTable
        loading={isPending}
        data={data?.data ?? []}
        pagination={pagination}
        updatePagination={updatePagination}
        columns={columns}
        totalPage={data?.meta.pagination.pageCount}
        onClickRow={(row) => {
          setOpenUpdateSheet(true)
          setSelection(row)
        }}
      />
    </Main>
  )
}

export default ProductVariantPage
