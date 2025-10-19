import { FC, useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import cloneDeep from 'lodash.clonedeep'
import { renameFile } from '@/utils/file'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Form } from '@/components/ui/form'
import DropzoneCustom from '@/components/shared/dropzone-custom'
import FileDetailDialog from '@/features/media-library/components/file-detail-dialog'
import UploadFileItem from '@/features/media-library/components/upload-file-item'
import { uploadFileSchema } from '@/features/media-library/helpers/schema'
import { FileCustomDef } from '@/features/media-library/types/file.type'

type Props = {
  open: boolean
  onClose: () => void
  onSuccess: () => void
  folder: number | null
}

const UploadFileForm: FC<Props> = ({ open, folder, onClose, onSuccess }) => {
  const [step, setStep] = useState<'CHOOSE' | 'UPLOAD'>('CHOOSE')
  const [files, setFiles] = useState<FileCustomDef[]>([])
  const [openFileDetail, setOpenFileDetail] = useState(false)
  const [fileSelection, setFileSelection] = useState<FileCustomDef>()
  const [uploadFlag, setUploadFlag] = useState(false)
  const [loading, setLoading] = useState(false)
  const [fileSuccess, setFileSuccess] = useState<string[]>([])

  const handleRemoveFile = (id: string) => {
    setFiles((prevFiles) => prevFiles.filter((f) => f.id !== id))
  }
  const form = useForm({
    resolver: zodResolver(uploadFileSchema),
    defaultValues: {
      name: '',
    },
  })
  const renderFiles = () => {
    if (files.length === 0) return null
    return (
      <div className='mt-4 grid max-h-[65vh] grid-cols-3 gap-4 overflow-auto pb-2'>
        {files.map((file) => {
          return (
            <UploadFileItem
              uploadFlag={uploadFlag}
              file={file}
              folder={folder}
              onClick={() => {
                setOpenFileDetail(true)
                setFileSelection(file)
              }}
              onRemove={() => {
                handleRemoveFile(file.id)
              }}
              onSuccess={() => {
                setFileSuccess((prev) => prev.concat(file.id))
              }}
            />
          )
        })}
      </div>
    )
  }

  const handleSubmit = async () => {
    setUploadFlag(true)
    setLoading(true)
  }
  const reset = () => {
    setFiles([])
    setStep('CHOOSE')
    setUploadFlag(false)
    setLoading(false)
    setFileSuccess([])
    form.reset()
  }
  const handleChangeFileName = (name: string) => {
    if (fileSelection) {
      const currentFiles = cloneDeep(files)
      const file = currentFiles.find((f) => f.id === fileSelection.id)
      const index = currentFiles.findIndex((f) => f.id === fileSelection.id)
      if (file) {
        const newFile = renameFile(file, name)
        currentFiles[index] = Object.assign(newFile, { id: file.id })
      }
      setFiles(currentFiles)
      setOpenFileDetail(false)
    }
  }
  useEffect(() => {
    setLoading(false)
    if (fileSuccess.length === files.length && files.length !== 0) {
      onSuccess()
      onClose()
      reset()
    }
  }, [fileSuccess, files])

  return (
    <AlertDialog
      open={open}
      onOpenChange={() => {
        reset()
        onClose()
      }}
    >
      <FileDetailDialog
        open={openFileDetail}
        onOpenChange={() => setOpenFileDetail(false)}
        file={fileSelection}
        onOK={handleChangeFileName}
      />
      <AlertDialogContent className='sm:max-w-7xl'>
        <AlertDialogHeader>
          <AlertDialogTitle>Tạo tệp đính kèm mới</AlertDialogTitle>
        </AlertDialogHeader>
        <div>
          <Form {...form}>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                e.stopPropagation()
                form.handleSubmit(handleSubmit)(e)
              }}
              className='space-y-8'
            >
              {step === 'CHOOSE' ? (
                <DropzoneCustom
                  onOk={(acceptFiles) => {
                    setFiles((prevFiles) => prevFiles.concat(acceptFiles))
                    setStep('UPLOAD')
                  }}
                />
              ) : (
                <div>
                  <div className='mb-4 flex items-center justify-between'>
                    <div className='text-sm'>
                      <p>{files.length} tệp đính kèm đã sẵn sàng để tải lên</p>
                      <p className='text-gray-600'>
                        Quản lý các tệp trước khi thêm chúng vào Thư viện
                      </p>
                    </div>
                    <Button type='button' onClick={() => setStep('CHOOSE')}>
                      Tải tệp mới
                    </Button>
                  </div>
                  {renderFiles()}
                </div>
              )}
              <AlertDialogFooter>
                <AlertDialogCancel>Huỷ bỏ</AlertDialogCancel>
                <Button disabled={!files.length} loading={loading}>
                  Xác nhận
                </Button>
              </AlertDialogFooter>
            </form>
          </Form>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default UploadFileForm
