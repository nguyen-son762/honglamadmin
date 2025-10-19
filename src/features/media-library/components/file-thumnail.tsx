import { FC } from 'react'
import { getFilePath } from '@/utils/file'
import NoPreviewThumbnail from '@/components/shared/no-preview-thumbnail'
import { isFileDef } from '@/features/media-library/helpers/util.media'
import { FileDef } from '@/features/media-library/types/file.type'

type Props = {
  file: File | FileDef
}

const FileThumbnail: FC<Props> = ({ file }) => {
  const isFileInCloud = isFileDef(file)
  const isImage = (isFileInCloud ? file.mime : file.type).startsWith('image/')
  const isVideo = (isFileInCloud ? file.mime : file.type).startsWith('video/')
  return (
    <>
      {isImage ? (
        <img
          src={isFileInCloud ? getFilePath(file) : URL.createObjectURL(file)}
          alt={file.name}
          className='h-full object-contain'
        />
      ) : isVideo ? (
        <video
          src={isFileInCloud ? getFilePath(file) : URL.createObjectURL(file)}
          className='h-full object-contain'
          controls
          playsInline
          autoPlay
        />
      ) : (
        <NoPreviewThumbnail />
      )}
    </>
  )
}

export default FileThumbnail
