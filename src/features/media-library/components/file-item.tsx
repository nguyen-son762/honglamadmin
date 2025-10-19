import { FC } from 'react'
import { IconEdit } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import {
  getExtensionFromMimeType,
  getFileCategoryFromMimeType,
  getFilePath,
} from '@/utils/file'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import NoPreviewThumbnail from '@/components/shared/no-preview-thumbnail'
import VideoThumbnail from '@/components/shared/video-thumbnail'
import { FileDef } from '@/features/media-library/types/file.type'

type Props = {
  file: FileDef
  onClick: () => void
  checked: boolean
  onCheck: () => void
  size?: 'default' | 'sm'
  editable?: boolean
}

const FileItem: FC<Props> = ({
  file,
  checked,
  size = 'default',
  editable = true,
  onClick,
  onCheck,
}) => {
  return (
    <Card
      className='group relative cursor-pointer overflow-hidden p-0'
      onClick={onClick}
    >
      <Checkbox
        checked={checked}
        onCheckedChange={onCheck}
        className='absolute top-2 left-2 size-5 bg-white'
        onClick={(e) => e.stopPropagation()}
      />
      {editable && (
        <div className='invisible absolute top-2 right-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100'>
          <Button variant='outline' size='sm'>
            <IconEdit />
          </Button>
        </div>
      )}
      <CardContent className='flex flex-col items-center px-0'>
        <div
          className={cn(
            'bg-mask mb-2 flex w-full items-center justify-center rounded',
            size === 'default' ? 'h-41' : 'h-32'
          )}
        >
          {getFileCategoryFromMimeType(file.mime) === 'image' ? (
            <img
              src={getFilePath(file)}
              alt={file.name}
              className={cn('h-full w-full rounded object-contain')}
            />
          ) : getFileCategoryFromMimeType(file.mime) === 'video' ? (
            <div className='flex h-full justify-center'>
              <VideoThumbnail videoUrl={file.url} />
            </div>
          ) : (
            <NoPreviewThumbnail />
          )}
        </div>
        <div className='flex w-full items-center justify-between px-3 pb-5 text-left'>
          <div>
            <div className='text-sm font-medium'>{file.name}</div>
            <div className='text-muted-foreground text-xs'>
              {file.width
                ? `${file.width}x${file.height}`
                : getExtensionFromMimeType(file.mime).toUpperCase()}
            </div>
          </div>
          <div className='rounded bg-gray-200 px-2 py-1.5 text-xs text-gray-600'>
            {getFileCategoryFromMimeType(file.mime).toUpperCase()}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default FileItem
