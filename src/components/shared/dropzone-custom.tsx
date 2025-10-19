import { FC } from 'react'
import clsx from 'clsx'
import { PlusCircle } from 'lucide-react'
import { useDropzone } from 'react-dropzone'
import { v4 as uuidv4 } from 'uuid'

type DropzoneCustomProps = {
  className?: string
  title?: string
  onOk: (files: (File & { id: string })[]) => void
}

const DropzoneCustom: FC<DropzoneCustomProps> = ({
  className,
  title,
  onOk,
}) => {
  const { getRootProps, getInputProps } = useDropzone({
    onDrop: async (acceptedFiles) => {
      onOk(acceptedFiles.map((file) => Object.assign(file, { id: uuidv4() })))
    },
    onDropRejected: () => {},
  })

  return (
    <div>
      {title && <p className='mb-2 text-sm font-medium'>{title}</p>}
      <section
        className={clsx(
          'relative flex h-60 cursor-pointer flex-col rounded border-[0.0625rem] border-dashed border-[#ced4da] bg-white p-4',
          className
        )}
      >
        <div
          {...getRootProps({ className: 'dropzone' })}
          className='flex h-full w-full flex-1 gap-2'
        >
          <input {...getInputProps()} />
          <div className='relative flex w-full flex-col items-center justify-center gap-5 space-x-1'>
            <PlusCircle className='text-gray-600' />
            <p className='text-sm font-medium'>
              Kéo hình ảnh vào đây hoặc nhấp để chọn tệp
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default DropzoneCustom
