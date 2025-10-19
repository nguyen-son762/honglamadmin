import { DotsHorizontalIcon } from '@radix-ui/react-icons'
import { Row } from '@tanstack/react-table'
import { IconEdit, IconLock, IconLockOpen2 } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { unLockUserApi } from '../apis/user.api'
import { useUsers } from '../context/users-context'
import { User } from '../helpers/schema'
import { useUser } from '../hooks/use-user'

interface DataTableRowActionsProps {
  row: Row<User>
}

export function DataTableRowActions({ row }: DataTableRowActionsProps) {
  const { setOpen, setCurrentRow } = useUsers()

  const { pagination } = usePaginationLocal()

  const { refetch } = useUser({
    page: pagination.page,
    pageSize: pagination.pageSize,
  })

  const handleAction = async (action: 'delete' | 'unlock') => {
    if (action == 'delete') {
      setCurrentRow(row.original)
      setOpen('delete')
    }
    if (action == 'unlock') {
      await unLockUserApi(String(row.original.id))
      await refetch()
    }
  }
  return (
    <>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button
            variant='ghost'
            className='data-[state=open]:bg-muted flex h-8 w-8 p-0'
          >
            <DotsHorizontalIcon className='h-4 w-4' />
            <span className='sr-only'>Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end' className='w-[160px]'>
          <DropdownMenuItem
            onClick={() => {
              setCurrentRow(row.original)
              setOpen('edit')
            }}
          >
            Chỉnh sửa user
            <DropdownMenuShortcut>
              <IconEdit size={16} />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem
            onClick={() =>
              handleAction(row.original.blocked ? 'unlock' : 'delete')
            }
            className={cn(
              row.original.blocked ? 'text-green-500!' : 'text-red-500!'
            )}
          >
            {row.original.blocked ? 'Mở khoá user' : 'Khoá user'}
            <DropdownMenuShortcut>
              {row.original.blocked ? (
                <IconLockOpen2 size={16} />
              ) : (
                <IconLock size={16} />
              )}
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  )
}
