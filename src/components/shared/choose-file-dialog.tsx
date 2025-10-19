import { FC, useEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import Empty from '@/assets/images/empty.png'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Button } from '@/components/ui/button'
import { DataTablePagination } from '@/components/shared/data-table-pagination'
import FileDetailDialog from '@/features/media-library/components/file-detail-dialog'
import FileItem from '@/features/media-library/components/file-item'
import HeaderBreadcrumb from '@/features/media-library/components/header-breadcrumb'
import UploadFileForm from '@/features/media-library/components/upload-file-form'
import { useGetFiles } from '@/features/media-library/hooks/use-file-query'
import { FileDef } from '@/features/media-library/types/file.type'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import Loading from './loading'

type Props = {
  open: boolean
  onClose: () => void
  onOk: (files: FileDef[]) => void
  isSingle?: boolean
}

const ChooseFileDialog: FC<Props> = ({
  open,
  isSingle = false,
  onClose,
  onOk,
}) => {
  const { pagination, updatePagination } = usePaginationLocal()
  const [folder, setFolder] = useState(0)
  const [filesSelection, setFilesSelection] = useState<FileDef[]>([])
  const [fileSelection, setFileSelection] = useState<FileDef>()
  const [openFileDetail, setOpenFileDetail] = useState(false)
  const [openUploadForm, setOpenUploadForm] = useState(false)

  useEffect(() => {
    if (!open) {
      reset()
    }
  }, [open])

  const reset = () => {
    setFilesSelection([])
    setFileSelection(undefined)
    setFolder(0)
    setOpenFileDetail(false)
  }

  const {
    refetch,
    data: files,
    isLoading: isLoadingFile,
  } = useGetFiles({
    page: pagination.page,
    pageSize: pagination.pageSize,
    sort: 'createdAt:DESC',
  })
  const handleCheck = (file: FileDef) => {
    if (!filesSelection.find((value) => value.id === file.id)) {
      if (isSingle) {
        setFilesSelection([file])
        return
      }
      setFilesSelection([...filesSelection, file])
    } else {
      if (isSingle) {
        setFilesSelection([])
        return
      }
      setFilesSelection(filesSelection.filter((value) => value.id !== file.id))
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent
        className='!max-w-[1400px] min-w-[90%]'
        aria-describedby='choose-file-dialog-description'
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <AlertDialogHeader className='text-center'>
          <AlertDialogTitle className='w-full'>Chọn tệp</AlertDialogTitle>
        </AlertDialogHeader>
        <div className='max-h-[75vh] overflow-auto'>
          <UploadFileForm
            open={openUploadForm}
            folder={folder}
            onClose={() => setOpenUploadForm(false)}
            onSuccess={refetch}
          />
          <FileDetailDialog
            open={openFileDetail}
            onOpenChange={() => setOpenFileDetail(false)}
            file={fileSelection}
            loading={false}
            onOK={() => {
              setOpenFileDetail(false)
            }}
          />
          <Tabs defaultValue='browser'>
            <TabsList>
              <TabsTrigger value='browser' className='min-w-52'>
                Tài nguyên
              </TabsTrigger>
              <TabsTrigger value='selected' className='min-w-52'>
                Đã chọn ({filesSelection.length})
              </TabsTrigger>
            </TabsList>
            <TabsContent value='browser'>
              {isLoadingFile ? (
                <div className='flex h-full min-h-[75vh] items-center justify-center'>
                  <Loading className='size-8' />
                </div>
              ) : (
                <>
                  <div className='mb-2 flex items-center justify-between space-y-2'>
                    <HeaderBreadcrumb
                      folder={folder}
                      type='dialog'
                      onChange={(item) => {
                        setFolder(item.id)
                      }}
                      onReset={() => {
                        setFolder(0)
                      }}
                    />
                    <div className='flex items-center space-x-2'>
                      <Button onClick={() => setOpenUploadForm(true)}>
                        <Plus />
                        Thêm tệp đính kèm
                      </Button>
                    </div>
                  </div>
                  {/* Assets */}
                  <div>
                    <p className='mb-2 text-lg font-medium'>
                      Tệp đính kèm ({files?.pagination.total})
                    </p>
                    <div className='grid grid-cols-2 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5'>
                      {!files?.results.length ? (
                        <div className='col-span-full flex flex-col items-center justify-center'>
                          <img
                            src={Empty}
                            className='h-20 object-contain'
                            alt='empty'
                          />
                          <p className='text-sm text-gray-500'>
                            Không có dữ liệu
                          </p>
                        </div>
                      ) : (
                        files?.results.map((file) => (
                          <FileItem
                            key={file.id}
                            file={file}
                            editable={false}
                            size='sm'
                            checked={
                              !!filesSelection.find(
                                (value) => value.id === file.id
                              )
                            }
                            onClick={() => {
                              setFileSelection(file)
                              setOpenFileDetail(true)
                            }}
                            onCheck={() => handleCheck(file)}
                          />
                        ))
                      )}
                      <div></div>
                    </div>
                    <div className='py-5'>
                      <DataTablePagination
                        pagination={pagination}
                        updatePagination={updatePagination}
                        totalPage={files?.pagination.pageCount || 1}
                      />
                    </div>
                  </div>
                </>
              )}
            </TabsContent>
            <TabsContent value='selected'>
              <div>
                <h2 className='mb-2 text-lg font-medium'>
                  Tệp đính kèm ({files?.pagination.total})
                </h2>
                <div className='grid grid-cols-2 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5'>
                  {!filesSelection.length ? (
                    <div className='col-span-full flex flex-col items-center justify-center'>
                      <img
                        src={Empty}
                        className='h-20 object-contain'
                        alt='empty'
                      />
                      <p className='text-sm text-gray-500'>Không có dữ liệu</p>
                    </div>
                  ) : (
                    filesSelection.map((file) => (
                      <FileItem
                        key={file.id}
                        file={file}
                        size='sm'
                        checked={
                          !!filesSelection.find((value) => value.id === file.id)
                        }
                        onClick={() => {
                          setFileSelection(file)
                          setOpenFileDetail(true)
                        }}
                        onCheck={() => {
                          if (
                            !filesSelection.find(
                              (value) => value.id === file.id
                            )
                          ) {
                            setFilesSelection([...filesSelection, file])
                          } else {
                            setFilesSelection(
                              filesSelection.filter(
                                (value) => value.id !== file.id
                              )
                            )
                          }
                        }}
                      />
                    ))
                  )}
                  <div></div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Huỷ bỏ</AlertDialogCancel>
          <Button
            type='button'
            onClick={() => {
              onOk(filesSelection)
              onClose()
            }}
          >
            Xác nhận
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default ChooseFileDialog
