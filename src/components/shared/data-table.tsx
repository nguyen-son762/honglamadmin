import * as React from 'react'
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  VisibilityState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { PaginationReq } from '@/types/app.type'
import { cn } from '@/lib/utils'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DataTablePagination } from './data-table-pagination'

type ComplexHeaders = {
  label: string
  rowSpan?: number
  colSpan?: number
}[][]

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[]
  data: TData[]
  totalPage?: number
  showToolbar?: boolean
  loading?: boolean
  complexHeaders?: ComplexHeaders
  bgRow?: string
  showFooter?: boolean
  onClickRow?: (row: TData) => void
  centerHeader?: boolean
  pagination?: PaginationReq
  updatePagination?: (params: PaginationReq) => void
}

export function DataTable<TData, TValue>({
  columns,
  data,
  totalPage,
  loading = false,
  showFooter = true,
  pagination,
  onClickRow,
  updatePagination,
}: DataTableProps<TData, TValue>) {
  const [rowSelection, setRowSelection] = React.useState({})
  const [columnVisibility, setColumnVisibility] =
    React.useState<VisibilityState>(
      columns.reduce((prev, current) => {
        return {
          ...prev,
          [current.id as string]: !current.enableHiding,
        }
      }, {})
    )
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  )
  const [sorting, setSorting] = React.useState<SortingState>([])

  const table = useReactTable<TData>({
    data,
    columns,
    defaultColumn: {
      minSize: 0,
      size: Number.MAX_SAFE_INTEGER,
      maxSize: Number.MAX_SAFE_INTEGER,
    },
    state: {
      sorting,
      columnVisibility,
      rowSelection,
      columnFilters,
    },
    enableRowSelection: true,
    onRowSelectionChange: setRowSelection,
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onColumnVisibilityChange: setColumnVisibility,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    rowCount: totalPage,
    manualPagination: true,
  })
  React.useEffect(() => {
    setColumnVisibility(
      columns.reduce((prev, current) => {
        return {
          ...prev,
          [current.id as string]: !current.enableHiding,
        }
      }, {})
    )
  }, [columns])

  return (
    <div>
      <div className='overflow-hidden rounded-md border'>
        <Table className='relative z-[1] transition-all'>
          <TableHeader>
            {table.getHeaderGroups().length > 0 &&
              table.getHeaderGroups().map((headerGroup, index) => (
                <TableRow key={headerGroup.id + index}>
                  {headerGroup.headers.map((header) => {
                    return (
                      <TableHead
                        key={header.id}
                        colSpan={header.colSpan}
                        rowSpan={1}
                        className={cn('text-foreground font-semibold')}
                        style={{
                          width:
                            header.getSize() === Number.MAX_SAFE_INTEGER
                              ? 'auto'
                              : header.getSize(),
                        }}
                      >
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                      </TableHead>
                    )
                  })}
                </TableRow>
              ))}
          </TableHeader>
          <TableBody>
            {loading ? (
              Array.from({ length: 10 }, (_, i) => i + 1).map((item) => (
                <TableRow key={item}>
                  {Array.from({ length: columns.length }, (_, i) => i + 1).map(
                    (col) => (
                      <TableCell key={col}>
                        <Skeleton className='h-4 w-full' />
                      </TableCell>
                    )
                  )}
                </TableRow>
              ))
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && 'selected'}
                  onClick={() => {
                    if (onClickRow) {
                      onClickRow(row.original)
                    }
                  }}
                  className={cn(onClickRow ? 'cursor-pointer' : '')}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        table.getHeaderGroups().length > 1
                          ? 'border border-b'
                          : ''
                      )}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={table.getAllLeafColumns().length}
                  className='h-24 text-center'
                >
                  Không có kết quả nào
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      {showFooter && pagination && updatePagination && (
        <DataTablePagination
          totalPage={totalPage || 1}
          disable={loading}
          table={table}
          pagination={pagination}
          updatePagination={updatePagination}
        />
      )}
    </div>
  )
}
