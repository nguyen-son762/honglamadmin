import { Link, useNavigate } from '@tanstack/react-router'
import { ColumnDef } from '@tanstack/react-table'
import { LocaleDef } from '@/types/app.type'
import { Plus } from 'lucide-react'
import English from '@/assets/images/english.png'
import Vietnam from '@/assets/images/vietnam.png'
import { formatDateVi } from '@/utils/date'
import { DatetimePattern } from '@/constants/date.constants'
import usePaginationLocal from '@/hooks/use-pagination-local'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Main } from '@/components/layout/main'
import CellActionLocale from '@/components/shared/cell-action-locale'
import { DataTable } from '@/components/shared/data-table'
import { DataTableColumnHeader } from '@/components/shared/data-table-column-header'
import {
  useRemoveVideoGroup,
  useVideoGroup,
} from '@/features/video/hooks/use-video-group'
import { VideoGroupDef } from '@/features/video/types/video-group.type'

const VideoGroupScreen = () => {
  const { pagination, updatePagination } = usePaginationLocal()
  const { data, isPending } = useVideoGroup({
    page: pagination.page,
    pageSize: pagination.pageSize,
    locale: 'vi',
  })
  const {
    mutateAsync: mutateRemoveVideoGroup,
    isSuccess,
    isPending: isPendingRemoveVideoGroup,
  } = useRemoveVideoGroup()
  const navigate = useNavigate()
  const handleRemove = async (video: VideoGroupDef, locale?: LocaleDef) => {
    await mutateRemoveVideoGroup({ documentId: video.documentId, locale })
  }
  const columns: ColumnDef<VideoGroupDef>[] = [
    {
      id: 'select',
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && 'indeterminate')
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label='Select all'
          className='translate-y-[2px]'
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label='Select row'
          className='translate-y-[2px]'
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'title',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Tiêu đề' />
      ),
      cell: ({ row }) => {
        return (
          <Link
            to='/video/group/update/$id'
            params={{
              id: row.original.documentId,
            }}
            className='flex space-x-2 text-blue-600'
          >
            {row.original.title}
          </Link>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'thumbnail',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Thumbnail' />
      ),
      cell: ({ row }) => {
        return (
          <div className='flex space-x-2 text-blue-600'>
            <img
              src={row.original.thumbnail?.url}
              className='h-[60px] w-[100px] object-cover'
              alt=''
            />
          </div>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'createdAt',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Ngày đăng' />
      ),
      cell: ({ row }) => {
        return (
          <div>
            {formatDateVi(
              row.original.createdAt,
              DatetimePattern.DEFAULT_PATTERN
            )}
          </div>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'status',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Trạng thái' />
      ),
      cell: ({ row }) => {
        return <div className='flex space-x-2'>{row.original.title}</div>
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'locale',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='Ngôn ngữ' />
      ),
      cell: ({ row }) => {
        return (
          <div className='flex items-center gap-4'>
            <img
              src={Vietnam}
              className='h-6 w-8 cursor-pointer object-cover'
              onClick={() => {
                navigate({
                  to: '/video/group/update/$id',
                  params: {
                    id: row.original.documentId,
                  },
                })
              }}
              alt='flag'
            />
            {row.original.localizations.length > 0 ? (
              <img
                src={English}
                className='h-6 w-8 cursor-pointer object-cover'
                onClick={() => {
                  navigate({
                    to: '/video/group/update/$id',
                    params: {
                      id: row.original.documentId,
                    },
                    search: {
                      locale: 'en',
                    },
                  })
                }}
                alt='flag'
              />
            ) : (
              <Button
                variant='outline'
                className='h-6 w-8'
                onClick={() => {
                  navigate({
                    to: '/video/group/create',
                    search: {
                      locale: 'en',
                      id: row.original.documentId,
                    },
                  })
                }}
              >
                <Plus />
              </Button>
            )}
          </div>
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: 'action',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='' />
      ),
      cell: ({ row }) => {
        return (
          <CellActionLocale
            onEditEn={() => {
              navigate({
                to: '/video/group/update/$id',
                params: {
                  id: row.original.documentId,
                },
                search: {
                  locale: 'en',
                },
              })
            }}
            isSuccess={isSuccess}
            onEditVi={() => {
              navigate({
                to: '/video/group/update/$id',
                params: {
                  id: row.original.documentId,
                },
              })
            }}
            loading={isPendingRemoveVideoGroup}
            onRemoveEn={
              row.original.localizations[0]
                ? () => handleRemove(row.original, 'en')
                : undefined
            }
            onRemoveAll={() => {
              handleRemove(row.original)
            }}
          />
        )
      },
      enableSorting: false,
      enableHiding: false,
    },
  ]

  return (
    <Main>
      <div className='mb-2 flex items-center justify-between'>
        <h3>Nhóm video</h3>
        <Link to='/video/group/create'>
          <Button>
            <Plus />
            Thêm nhóm video
          </Button>
        </Link>
      </div>
      <div>
        <DataTable
          loading={isPending}
          data={data?.data || []}
          columns={columns}
          updatePagination={updatePagination}
        />
      </div>
    </Main>
  )
}

export default VideoGroupScreen
