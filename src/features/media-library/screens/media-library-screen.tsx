import { useEffect, useState } from 'react'
import { Route } from '@/routes/_authenticated/media-library'
import { Plus } from 'lucide-react'
import Empty from '@/assets/images/empty.png'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Main } from '@/components/layout/main'
import ConfirmDialog from '@/components/shared/confirm-dialog'
import { DataTablePagination } from '@/components/shared/data-table-pagination'
import FileDetailDialog from '@/features/media-library/components/file-detail-dialog'
import FileItem from '@/features/media-library/components/file-item'
import UploadFileForm from '@/features/media-library/components/upload-file-form'
import {
  useGetFiles,
  useRemoveMultipleFile,
  useUpdateFile,
} from '@/features/media-library/hooks/use-file-query'
import { FileDef } from '@/features/media-library/types/file.type'

const MediaLibraryScreen = () => {
  const { folderPath, folder } = Route.useSearch()
  const [openUploadForm, setOpenUploadForm] = useState(false)
  const [fileSelection, setFileSelection] = useState<FileDef>()
  const [openFileDetail, setOpenFileDetail] = useState(false)
  const [filesSelection, setFilesSelection] = useState<FileDef[]>([])
  const [openRemoveConfirm, setOpenRemoveConfirm] = useState(false)
  const { mutateAsync, isPending: isPendingUpdateFile } = useUpdateFile()
  const { pagination: paginationLocal, updatePagination } = usePaginationLocal()
  const {
    refetch,
    data: files,
    isPending,
  } = useGetFiles({
    page: paginationLocal.page,
    pageSize: paginationLocal.pageSize,
    sort: 'createdAt:DESC',
  })
  const { mutateAsync: mutateAsyncRemove, isPending: isPendingRemove } =
    useRemoveMultipleFile()

  const handleChangeName = (name: string) => {
    if (!fileSelection) return
    mutateAsync({
      id: fileSelection.id,
      data: {
        fileInfo: {
          name,
        },
      },
    }).then(() => {
      refetch()
    })
    setOpenFileDetail(false)
  }
  const handleCheckFile = (file: FileDef) => {
    if (filesSelection.find((value) => value.id === file.id)) {
      setFilesSelection(filesSelection.filter((value) => value.id !== file.id))
    } else {
      setFilesSelection([...filesSelection, file])
    }
  }
  const handleRemoveBulkAssets = () => {
    mutateAsyncRemove({
      fileIds: filesSelection.map((file) => file.id),
      folderIds: [],
    }).then(() => {
      setFilesSelection([])
      setOpenRemoveConfirm(false)
    })
  }
  useEffect(() => {
    setFilesSelection([])
  }, [folder, folderPath])

  return (
    <Main>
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
        loading={isPendingUpdateFile}
        onOK={handleChangeName}
      />
      <ConfirmDialog
        open={openRemoveConfirm}
        onClose={() => setOpenRemoveConfirm(false)}
        onOk={handleRemoveBulkAssets}
        loading={isPendingRemove}
      />
      <div className='mb-2 flex items-center justify-between space-y-2'>
        <h2 className='text-2xl font-bold tracking-tight'>Thư viện</h2>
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
          {isPending ? (
            Array.from({ length: 5 }).map((_, index) => (
              <div key={index}>
                <Skeleton className='h-41 w-full' />
                <div className='mt-3 space-y-2'>
                  <Skeleton className='h-4 w-[250px]' />
                  <Skeleton className='h-4 w-16' />
                </div>
              </div>
            ))
          ) : !files?.results.length ? (
            <div className='col-span-full flex flex-col items-center justify-center'>
              <img src={Empty} className='h-20 object-contain' alt='empty' />
              <p className='text-sm text-gray-500'>Không có dữ liệu</p>
            </div>
          ) : (
            files?.results.map((file) => (
              <FileItem
                key={file.id}
                file={file}
                checked={!!filesSelection.find((value) => value.id === file.id)}
                onClick={() => {
                  setFileSelection(file)
                  setOpenFileDetail(true)
                }}
                onCheck={() => handleCheckFile(file)}
              />
            ))
          )}
          <div></div>
        </div>
        <div className='py-5'>
          <DataTablePagination
            pagination={{
              page: files?.pagination.page || 1,
              pageSize: files?.pagination.pageSize || 10,
            }}
            totalPage={files?.pagination.total || 1}
            updatePagination={updatePagination}
          />
        </div>
      </div>
    </Main>
  )
}

export default MediaLibraryScreen
