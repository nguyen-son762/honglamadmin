import { useEffect, useState } from 'react'
import { IconEdit, IconTrash } from '@tabler/icons-react'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

type Props = {
  onEditVi: () => void
  onEditEn: () => void
  onRemoveEn?: () => void
  onRemoveAll: () => void
  isSuccess?: boolean
  loading?: boolean
}

const CellActionLocale = ({
  isSuccess,
  loading,
  onEditVi,
  onEditEn,
  onRemoveEn,
  onRemoveAll,
}: Props) => {
  const [isRemoveAll, setIsRemoveAll] = useState(false)
  const [openDialog, setOpenDialog] = useState(false)
  useEffect(() => {
    if (isSuccess && openDialog) {
      setOpenDialog(false)
    }
  }, [isSuccess])

  return (
    <div className='flex items-center justify-center gap-3'>
      <AlertDialog open={openDialog} onOpenChange={setOpenDialog}>
        <AlertDialogContent>
          <AlertDialogHeader className='flex-col'>
            <AlertDialogTitle className='text-red-500'>
              {isRemoveAll ? 'Xoá tất cả bản ghi' : 'Xoá bản ghi tiếng Anh'}
            </AlertDialogTitle>
            <AlertDialogDescription>
              Không thể hoàn tác hành động này. Thao tác này sẽ xóa dữ liệu của
              bạn khỏi máy chủ của chúng tôi.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className='mt-6'>
            <AlertDialogCancel>Huỷ bỏ</AlertDialogCancel>
            <Button
              loading={loading}
              onClick={() => {
                if (isRemoveAll) {
                  onRemoveAll()
                } else {
                  onRemoveEn?.()
                }
              }}
            >
              Tiếp tục
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <IconEdit className='cursor-pointer text-blue-500' />
        </DropdownMenuTrigger>
        <DropdownMenuContent className='w-56' align='end'>
          <DropdownMenuItem onClick={onEditVi} className='text-nowrap'>
            <IconEdit className='cursor-pointer text-blue-500' /> Cập nhật tiếng
            Việt
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onEditEn} className='text-nowrap'>
            <IconEdit className='cursor-pointer text-blue-500' /> Cập nhật tiếng
            Anh
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <IconTrash className='cursor-pointer text-red-600' />
        </DropdownMenuTrigger>
        <DropdownMenuContent className='w-56' align='end'>
          {onRemoveEn && (
            <DropdownMenuItem
              onClick={() => {
                setOpenDialog(true)
                setIsRemoveAll(false)
              }}
            >
              <IconTrash className='cursor-pointer text-red-600' />
              Xoá tiếng Anh
            </DropdownMenuItem>
          )}
          <DropdownMenuItem
            onClick={() => {
              setOpenDialog(true)
              setIsRemoveAll(true)
            }}
          >
            <IconTrash className='cursor-pointer text-red-600' />
            Xoá tất cả
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export default CellActionLocale
