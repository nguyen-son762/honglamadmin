import { FC, useEffect } from 'react'
import { IconEdit, IconTrash } from '@tabler/icons-react'
import { X } from 'lucide-react'
import { getExtensionFromMimeType } from '@/utils/file'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import FileThumbnail from '@/features/media-library/components/file-thumnail'
import { useUploadFile } from '@/features/media-library/hooks/use-file-query'
import { FileCustomDef } from '@/features/media-library/types/file.type'

type Props = {
  file: FileCustomDef
  onClick: () => void
  onRemove: () => void
  uploadFlag: boolean
  onSuccess: () => void
  folder: number | null
}

const UploadFileItem: FC<Props> = ({
  file,
  uploadFlag,
  folder,
  onClick,
  onRemove,
  onSuccess,
}) => {
  const { mutateAsync, progress, isPending, isError } = useUploadFile()

  const extension = getExtensionFromMimeType(file.type)
  const handleUpload = async () => {
    await mutateAsync({
      fileInfo: {
        name: file.name,
        folder: folder || null,
      },
      files: file,
    }).then(() => {
      onSuccess()
    })
  }
  useEffect(() => {
    if (uploadFlag) {
      handleUpload()
    }
  }, [uploadFlag])

  return (
    <div
      key={file.id}
      className='group cursor-pointer overflow-hidden rounded border shadow'
      onClick={() => {
        onClick()
      }}
    >
      <div className='bg-mask relative flex h-40 justify-center'>
        <div className='invisible absolute top-1 right-1 opacity-0 transition-all group-hover:visible group-hover:opacity-100'>
          <Button
            className='mr-2 text-gray-400'
            onClick={(e) => {
              e.stopPropagation()
              onRemove()
            }}
            type='button'
            variant='outline'
            size='sm'
            aria-label='Xóa tệp'
          >
            <IconTrash size={18} />
          </Button>
          <Button
            className='text-gray-400'
            onClick={onClick}
            type='button'
            variant='outline'
            size='sm'
            aria-label='Xóa tệp'
          >
            <IconEdit size={18} />
          </Button>
        </div>
        {isPending ? (
          <div className='flex h-full w-full flex-col items-center justify-center bg-gray-200'>
            <Progress value={progress} className='w-24' />
            <p className='mt-2 text-sm'>{progress}/100%</p>
            <Button variant='ghost' type='button' className='text-gray-600'>
              Huỷ <X />
            </Button>
          </div>
        ) : isError ? (
          <div className='flex h-full w-full flex-col items-center justify-center bg-red-100'>
            <X
              className='text-red-500'
              size={24}
              onClick={(e) => {
                e.stopPropagation()
                onRemove()
              }}
            />
            <p className='text-sm text-red-500'>Tải lên thất bại</p>
          </div>
        ) : (
          <FileThumbnail file={file} />
        )}
      </div>
      <div className='px-3 pt-2 pb-4'>
        <div>
          <p className='line-clamp-2 text-xs font-medium'>{file.name}</p>
          <p className='mt-1 text-xs text-gray-600'>{extension}</p>
        </div>
      </div>
    </div>
  )
}

export default UploadFileItem
