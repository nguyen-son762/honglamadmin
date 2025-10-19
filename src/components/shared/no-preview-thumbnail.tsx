import { IconFileFilled } from '@tabler/icons-react'

const NoPreviewThumbnail = () => {
  return (
    <div className='flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-white to-[#f6f6f9]'>
      <IconFileFilled size={32} className='mb-1 text-gray-500' />
      <p className='text-xs text-gray-500'>
        Không có bản xem trước nào khả dụng
      </p>
    </div>
  )
}

export default NoPreviewThumbnail
