import { FC } from 'react'
import { IconAlertCircle } from '@tabler/icons-react'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'

type Props = {
  name?: string
  open: boolean
  onClose: () => void
  onOk: () => void
  loading?: boolean
}

const ConfirmDialog: FC<Props> = ({
  open,
  loading,
  name = '',
  onClose,
  onOk,
}) => {
  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader className='text-center'>
          <AlertDialogTitle className='w-full text-center'>
            Xác nhận
          </AlertDialogTitle>
        </AlertDialogHeader>
        <div className='flex flex-col items-center justify-center'>
          <IconAlertCircle className='text-red-600' size={32} />
          <p className='mt-2 text-sm'>
            Bạn có chắc chắn muốn xoá "
            <span className='font-medium'>{name}</span>" không?
          </p>
        </div>
        <AlertDialogFooter className='mt-6 grid grid-cols-2 gap-3'>
          <AlertDialogCancel>Huỷ bỏ</AlertDialogCancel>
          <Button loading={loading} variant='destructive' onClick={onOk}>
            Xác nhận
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default ConfirmDialog
