import { Link, useNavigate } from '@tanstack/react-router'
import { ColumnDef } from '@tanstack/react-table'
import { LocaleDef } from '@/types/app.type'
import { FolderOpen, Plus } from 'lucide-react'
import English from '@/assets/images/english.png'
import Vietnam from '@/assets/images/vietnam.png'
import { formatDateVi } from '@/utils/date'
import { DatetimePattern } from '@/constants/date.constants'
import usePaginationLocal from '@/hooks/use-pagination-local'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Main } from '@/components/layout/main'
import CellActionLocale from '@/components/shared/cell-action-locale'
import { DataTable } from '@/components/shared/data-table'
import { DataTableColumnHeader } from '@/components/shared/data-table-column-header'
import {
  useGalleryCategory,
  useGalleryCategoryDetail,
  useRemoveGalleryCategory,
} from '@/features/gallery/hooks/use-gallery-category'
import { GalleryCategoryDef } from '@/features/gallery/types/gallery-category.type'

type Props = {
  id: string
}

const GalleryCategoryDetailScreen = ({ id }: Props) => {
  const { pagination, updatePagination } = usePaginationLocal()
  const { data: galleryDetail } = useGalleryCategoryDetail(id)
  const {
    mutateAsync: mutateRemoveGalleryCategory,
    isSuccess,
    isPending: isPendingRemoveGalleryCategory,
  } = useRemoveGalleryCategory()
  const { data, isPending } = useGalleryCategory({
    page: pagination.page,
    pageSize: pagination.pageSize,
    locale: 'vi',
    parent: id,
  })
  const navigate = useNavigate()
  const handleRemove = async (
    galleryCategory: GalleryCategoryDef,
    locale?: LocaleDef
  ) => {
    await mutateRemoveGalleryCategory({
      documentId: galleryCategory.documentId,
      locale,
    })
  }
  const columns: ColumnDef<GalleryCategoryDef>[] = [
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
          <div>
            <Link
              to='/gallery/category/update/$id'
              params={{
                id: row.original.documentId,
              }}
              className='flex space-x-2 text-blue-600'
            >
              {row.original.title}
            </Link>
          </div>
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
                  to: '/gallery/category/update/$id',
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
                    to: '/gallery/category/update/$id',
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
                    to: '/gallery/category/create',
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
                to: '/gallery/category/update/$id',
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
                to: '/gallery/category/update/$id',
                params: {
                  id: row.original.documentId,
                },
              })
            }}
            loading={isPendingRemoveGalleryCategory}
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
        <h3>Quản lý danh mục thư viện ảnh</h3>
        <Link to='/gallery/category/create'>
          <Button>
            <Plus />
            Thêm danh mục
          </Button>
        </Link>
      </div>
      <div className='mb-4'>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild className='flex items-center gap-1'>
                <Link to='/gallery/category'>
                  <FolderOpen size={16} />
                  Danh sách
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{galleryDetail?.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div>
        <DataTable
          pagination={pagination}
          updatePagination={updatePagination}
          loading={isPending}
          data={data?.data || []}
          columns={columns}
          totalPage={data?.meta.pagination.pageCount}
        />
      </div>
    </Main>
  )
}

export default GalleryCategoryDetailScreen
