import { FC, ReactNode, useState } from 'react'
import { IconCirclePlus } from '@tabler/icons-react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getFileCategoryFromMimeType, getFilePath } from '@/utils/file'
import { FileDef } from '@/features/media-library/types/file.type'
import ChooseFileDialog from './choose-file-dialog'
import NoPreviewThumbnail from './no-preview-thumbnail'
import VideoThumbnail from './video-thumbnail'

type Props = {
  value?: FileDef
  onChange: (file?: FileDef) => void
  children?: ReactNode
  className?: string
}

const SelectImageBox: FC<Props> = ({
  value,
  children,
  className,
  onChange,
}) => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <ChooseFileDialog
        open={open}
        isSingle
        onClose={() => setOpen(false)}
        onOk={(files) => {
          onChange(files[0] || undefined)
        }}
      />
      <div
        className={cn(
          'relative flex h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-gray-400',
          className
        )}
        onClick={() => setOpen(true)}
      >
        {value && (
          <div
            className='absolute top-0 right-0 flex h-7 w-7 translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-gray-200 p-2'
            onClick={(e) => {
              e.stopPropagation()
              onChange(undefined)
            }}
          >
            <X strokeWidth={3} />
          </div>
        )}
        {value ? (
          getFileCategoryFromMimeType(value.mime) === 'image' ? (
            <img
              src={getFilePath(value)}
              alt={value.name}
              className={cn('h-full w-full rounded-lg object-cover')}
            />
          ) : getFileCategoryFromMimeType(value.mime) === 'video' ? (
            <div className='flex h-full justify-center'>
              <VideoThumbnail videoUrl={value.url} />
            </div>
          ) : (
            <NoPreviewThumbnail />
          )
        ) : children ? (
          children
        ) : (
          <>
            <IconCirclePlus className='text-blue-500' />
            <p className='line-clamp-2 px-4 text-center text-sm text-wrap text-gray-600'>
              Nhấp để thêm file hoặc kéo vào thả file vào khu vực này
            </p>
          </>
        )}
      </div>
    </>
  )
}

export default SelectImageBox
