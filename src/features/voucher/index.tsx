import { Link } from '@tanstack/react-router'
import { Plus } from 'lucide-react'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Button } from '@/components/ui/button'
import { Main } from '@/components/layout/main'
import { DataTable } from '@/components/shared/data-table'
import { columns } from './components/column'
import { useVouchers } from './hooks/use-vouchers'

const VoucherPage = () => {
  const { pagination, updatePagination } = usePaginationLocal()
  const { data, isPending } = useVouchers({
    page: pagination.page,
    pageSize: pagination.pageSize,
  })
  return (
    <Main>
      <div className='mb-2 flex items-center justify-between'>
        <h3>Mã khuyến mại</h3>
        <Link to='/voucher/create'>
          <Button>
            <Plus />
            Thêm mới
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

export default VoucherPage
