import { FC, useEffect, useState } from 'react'
import { z } from 'zod'
import axios from 'axios'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { IconDownload, IconLink, IconTrash } from '@tabler/icons-react'
import { toast } from 'sonner'
import { formatDateVi } from '@/utils/date'
import {
  formatByteSize,
  getExtensionFromMimeType,
  getFileDimension,
  getFilePath,
} from '@/utils/file'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import ConfirmDialog from '@/components/shared/confirm-dialog'
import FileThumbnail from '@/features/media-library/components/file-thumnail'
import {
  UPDATE_FILE_DEFAULT_VALUES,
  updateFileSchema,
} from '@/features/media-library/helpers/schema'
import { isFileDef } from '@/features/media-library/helpers/util.media'
import { useRemoveFile } from '@/features/media-library/hooks/use-file-query'
import {
  FileCustomDef,
  FileDef,
} from '@/features/media-library/types/file.type'

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  file?: FileCustomDef | FileDef
  onOK: (name: string) => void
  loading?: boolean
}

const FileDetailDialog: FC<Props> = ({
  open,
  file,
  loading,
  onOpenChange,
  onOK,
}) => {
  const form = useForm({
    resolver: zodResolver(updateFileSchema),
    defaultValues: {
      name: file?.name || UPDATE_FILE_DEFAULT_VALUES.name,
    },
  })
  const [loadingDownload, setLoadingDownload] = useState(false)
  const [dimension, setDimension] = useState('')
  const [openRemove, setOpenRemove] = useState(false)
  const { mutateAsync, isPending } = useRemoveFile()
  const handleDimension = async (file: File | FileDef) => {
    let result = ''
    if (isFileDef(file)) {
      result = file.width ? `${file.width}x${file.height}` : ''
      setDimension(result)
      return
    }
    result = await getFileDimension(file)
    setDimension(result)
  }
  const onSubmit = (data: z.infer<typeof updateFileSchema>) => {
    // Handle form submission logic here}
    onOK(data.name)
  }
  useEffect(() => {
    if (file && open) {
      handleDimension(file)
      form.reset({
        name: file.name,
      })
    }
  }, [file, open])

  if (!file) {
    return null
  }
  const isFileInCloud = isFileDef(file)
  const handleDownload = async () => {
    if (isFileInCloud) {
      try {
        setLoadingDownload(true)
        const response = await axios.get(getFilePath(file), {
          responseType: 'blob', // Important!
        })

        const blob = new Blob([response.data], {
          type: response.headers['content-type'] || 'video/mp4',
        })

        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = file.name || 'video.mp4'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      } catch (error) {
        console.error('Download failed:', error)
      } finally {
        setLoadingDownload(false)
      }
    }
  }
  const handleCopyLink = () => {
    if (isFileInCloud) {
      const link = getFilePath(file)
      navigator.clipboard.writeText(link).then(() => {
        toast.success('Đã sao chép')
      })
    }
  }
  const handleRemove = () => {
    if (isFileInCloud) {
      mutateAsync(file.id).then(() => {
        setOpenRemove(false)
        onOpenChange(false)
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className='sm:max-w-3xl'
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <ConfirmDialog
          open={openRemove}
          onClose={() => setOpenRemove(false)}
          loading={isPending}
          onOk={handleRemove}
        />
        <DialogHeader>
          <DialogTitle>Chi tiết</DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className='grid grid-cols-2 gap-4'>
              <div className='overflow-hidden rounded-sm border'>
                <div className='flex h-13 items-center justify-end gap-x-2 bg-gray-200 px-3'>
                  {isFileInCloud && (
                    <>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            type='button'
                            variant='outline'
                            size='icon'
                            onClick={() => setOpenRemove(true)}
                          >
                            <IconTrash className='text-gray-500' />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Xoá</TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            type='button'
                            variant='outline'
                            size='icon'
                            onClick={handleDownload}
                            loading={loadingDownload}
                          >
                            <IconDownload className='text-gray-500' />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Tải về</TooltipContent>
                      </Tooltip>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            type='button'
                            variant='outline'
                            size='icon'
                            onClick={handleCopyLink}
                          >
                            <IconLink className='text-gray-500' />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>Sao chép liên kết</TooltipContent>
                      </Tooltip>
                    </>
                  )}
                </div>
                <div className='bg-mask flex h-52 w-full items-center justify-center'>
                  <FileThumbnail file={file} />
                </div>
                <div className='h-13 bg-gray-200'></div>
              </div>
              <div>
                <div className='mb-4 grid grid-cols-2 gap-4 rounded-sm bg-gray-100 p-4 text-sm'>
                  <div>
                    <p className='mb-1 text-gray-800'>Kich thước</p>
                    <p className='text-gray-600'>{formatByteSize(file.size)}</p>
                  </div>
                  <div>
                    <p className='mb-1 text-gray-800'>Tỉ lệ</p>
                    <p className='text-gray-600'>{dimension}</p>
                  </div>
                  <div>
                    <p className='mb-1 text-gray-800'>Ngày</p>
                    <p className='text-gray-600'>
                      {formatDateVi(
                        isFileInCloud
                          ? file.createdAt
                          : new Date(file.lastModified)
                      )}
                    </p>
                  </div>
                  <div>
                    <p className='mb-1 text-gray-800'>Loại</p>
                    <p className='text-gray-600'>
                      {isFileInCloud
                        ? file.ext.replace('.', '')
                        : getExtensionFromMimeType(file.name)}
                    </p>
                  </div>
                </div>
                <FormField
                  control={form.control}
                  name='name'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tên tệp</FormLabel>
                      <FormControl>
                        <Input placeholder='' {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant='outline'>Huỷ bỏ</Button>
              </DialogClose>
              <Button type='submit' loading={loading}>
                Xác nhận
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}

export default FileDetailDialog
