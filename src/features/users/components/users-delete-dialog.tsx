import { IconAlertTriangle } from '@tabler/icons-react'
import { toast } from 'sonner'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { ConfirmDialog } from '@/components/confirm-dialog'
import { lockUserApi } from '@/features/users/apis/user.api'
import { useUser } from '@/features/users/hooks/use-user'
import { User } from '../helpers/schema'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  currentRow: User
}

export function UsersDeleteDialog({ open, onOpenChange, currentRow }: Props) {
  const { pagination } = usePaginationLocal()

  const { refetch } = useUser({
    page: pagination.page,
    pageSize: pagination.pageSize,
  })

  const handleDelete = async () => {
    try {
      await lockUserApi(String(currentRow.id))
      await refetch()
      onOpenChange(false)
    } catch {
      toast.error('Có lỗi, vui lòng thử lại sau')
    }
  }

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      handleConfirm={handleDelete}
      title={
        <div className='text-destructive'>
          <IconAlertTriangle
            className='stroke-destructive mr-1 inline-block'
            size={18}
          />{' '}
          Khoá user
        </div>
      }
      desc={
        <div className='my-4 space-y-4'>
          <p className='mb-2'>
            Bạn có chắc chắn muốn khoá user{' '}
            <span className='font-bold'>{currentRow.username} </span>?
          </p>
          <Alert variant='destructive'>
            <AlertTitle>Lưu ý!</AlertTitle>
            <AlertDescription>
              User không thể đăng nhập vào tài khoản của họ trên website
            </AlertDescription>
          </Alert>
        </div>
      }
      confirmText='Khoá user'
      cancelBtnText='Quay lại'
      destructive
    />
  )
}
