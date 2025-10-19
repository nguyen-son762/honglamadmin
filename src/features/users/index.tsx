import { IconUserPlus } from '@tabler/icons-react'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Button } from '@/components/ui/button'
import { Main } from '@/components/layout/main'
import { DataTable } from '@/components/shared/data-table'
import { useUser } from '@/features/users/hooks/use-user'
import { columns } from './components/users-columns'
import { UsersDialogs } from './components/users-dialogs'
import { useUsers } from './context/users-context'

export default function Users() {
  const { pagination, updatePagination } = usePaginationLocal()
  const { setOpen } = useUsers()

  const { data, isPending } = useUser({
    page: pagination.page,
    pageSize: pagination.pageSize,
  })

  return (
    <Main>
      <div className='mb-2 flex flex-wrap items-center justify-between space-y-2'>
        <h2 className='text-2xl font-bold tracking-tight'>
          Danh sách thành viên
        </h2>
        <div className='flex gap-2'>
          <Button className='space-x-1' onClick={() => setOpen('add')}>
            <span>Thêm mới thành viên</span> <IconUserPlus size={18} />
          </Button>
        </div>
      </div>
      <div className='-mx-4 flex-1 overflow-auto px-4 py-1 lg:flex-row lg:space-y-0 lg:space-x-12'>
        <DataTable
          pagination={pagination}
          updatePagination={updatePagination}
          loading={isPending}
          data={data?.data || []}
          columns={columns}
          totalPage={data?.meta.pagination.pageCount}
        />
      </div>
      <UsersDialogs />
    </Main>
  )
}
