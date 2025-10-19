import { Table } from '@tanstack/react-table'
import { cn } from '@/lib/utils'
import { PAGE_DEFAULT } from '@/constants/app.constant'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface IPagination {
  page: number
  pageSize: number
}

interface DataTablePaginationProps<TData> {
  table?: Table<TData>
  totalPage: number
  disable?: boolean
  pagination: IPagination
  updatePagination: (params: IPagination) => void
}

export const DataTablePagination = <TData,>({
  totalPage,
  disable = false,
  pagination,
  updatePagination,
}: DataTablePaginationProps<TData>) => {
  const generatePageNumbers = () => {
    const { page } = pagination
    const pages: (number | '...')[] = []
    const maxVisiblePages = 5 // Adjust for more/less visible numbers

    if (totalPage <= maxVisiblePages) {
      // If pages are few, show all
      for (let i = 1; i <= totalPage; i++) pages.push(i)
    } else {
      // Always show first and last page
      pages.push(1)

      if (page > 3) {
        pages.push('...')
      }

      const start = Math.max(2, page - 1)
      const end = Math.min(totalPage - 1, page + 1)

      for (let i = start; i <= end; i++) {
        pages.push(i)
      }

      if (page < totalPage - 2) {
        pages.push('...')
      }

      pages.push(totalPage)
    }

    return pages
  }
  return (
    <div
      className={cn(
        'mt-3 flex w-full items-center justify-between overflow-auto',
        disable ? 'pointer-events-none opacity-70' : ''
      )}
    >
      <div className='flex w-full items-center justify-between'>
        <div className='flex flex-1 items-center space-x-2'>
          <p className='text-muted-foreground hidden text-sm font-medium text-nowrap sm:block'>
            Hiển thị
          </p>
          <Select
            value={`${pagination.pageSize}`}
            onValueChange={(value) => {
              updatePagination({
                page: 1,
                pageSize: Number(value),
              })
            }}
          >
            <SelectTrigger className='h-8 w-[70px]'>
              <SelectValue placeholder={pagination.pageSize} />
            </SelectTrigger>
            <SelectContent side='top'>
              {[10, 20, 50, 70].map((pageSize) => (
                <SelectItem key={pageSize} value={`${pageSize}`}>
                  {pageSize}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <p className='text-muted-foreground'>trang</p>
        </div>
        <Pagination className='w-auto'>
          <PaginationContent>
            <PaginationItem
              isDisabled={pagination.page === PAGE_DEFAULT}
              onClick={() =>
                updatePagination({
                  page: pagination.page - 1,
                  pageSize: pagination.pageSize,
                })
              }
            >
              <PaginationPrevious />
            </PaginationItem>
            {generatePageNumbers().map((p, index) => (
              <PaginationItem key={index}>
                {p === '...' ? (
                  <PaginationEllipsis />
                ) : (
                  <PaginationLink
                    className='cursor-pointer'
                    isActive={pagination.page === p}
                    onClick={() =>
                      updatePagination({
                        page: p,
                        pageSize: pagination.pageSize,
                      })
                    }
                  >
                    {p}
                  </PaginationLink>
                )}
              </PaginationItem>
            ))}
            <PaginationItem
              isDisabled={pagination.page === totalPage}
              onClick={() =>
                updatePagination({
                  page: pagination.page + 1,
                  pageSize: pagination.pageSize,
                })
              }
            >
              <PaginationNext />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  )
}
