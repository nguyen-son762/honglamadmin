import { useEffect, useState } from 'react'
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { LocaleDef } from '@/types/app.type'
import { toast } from 'sonner'
import useInfinityPagination from '@/hooks/use-infinity-pagination'
import {
  createGalleryGroupApi,
  createGalleryGroupEnApi,
  getGalleryGroupApi,
  getGalleryGroupDetailApi,
  removeGalleryGroupApi,
  updateGalleryGroupApi,
} from '@/features/gallery/apis/gallery-group.api'
import {
  CreateGalleryGroupReq,
  GalleryGroupDef,
  GetGalleryGroupParams,
} from '@/features/gallery/types/gallery-group.type'

export const useGalleryGroup = (params: GetGalleryGroupParams) => {
  const query = useQuery({
    queryKey: ['useGalleryGroup', params],
    queryFn: () => getGalleryGroupApi(params),
  })
  return query
}

export const useGalleryGroupDetail = (
  id?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['useGalleryGroupDetail', id],
    queryFn: () => {
      if (id) {
        return getGalleryGroupDetailApi(id, locale)
      }
    },
    enabled: !!id,
  })
  return query
}

export const useGetInfinityGalleryGroup = (locale: LocaleDef) => {
  const [query, setQuery] = useState('')
  const { pagination, reset } = useInfinityPagination()
  const [groupList, setGroupList] = useState<GalleryGroupDef[]>([])
  const { data, isPending, refetch, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery({
      queryKey: ['useGetInfinityGalleryGroup', query, locale],
      queryFn: async ({ pageParam }) => {
        return getGalleryGroupApi({
          page: pageParam,
          pageSize: pagination.pageSize,
          name: query.trim() || undefined,
          locale,
        })
      },
      initialData: undefined,
      getNextPageParam: (data) =>
        data.meta.pagination.page < data.meta.pagination.pageCount
          ? data.meta.pagination.page + 1
          : undefined,
      initialPageParam: 1,
    })
  const onSearch = (value: string) => {
    setQuery(value)
    reset()
  }
  useEffect(() => {
    let result: GalleryGroupDef[] = []
    const pages = data?.pages
    if (pages) {
      pages.forEach((page) => {
        result = result.concat(page.data)
      })
    }
    setGroupList(result)
  }, [data?.pages])
  const isEmpty = groupList.length === 0 && !isFetching
  return {
    data,
    groupList,
    isPending,
    hasNextPage,
    isFetching,
    isEmpty,
    refetch,
    fetchNextPage,
    onSearch,
  }
}

export const useCreateGalleryGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createGalleryGroupApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryGroup'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useCreateEnGalleryGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateGalleryGroupReq }) =>
      createGalleryGroupEnApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryGroup'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useUpdateGalleryGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateGalleryGroupReq }) =>
      updateGalleryGroupApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryGroup'] })
      toast.success('Cập nhật danh mục thành công')
    },
  })

  return mutation
}

export const useRemoveGalleryGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeGalleryGroupApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryGroup'] })
      toast.success('Xoá danh mục thành công')
    },
  })

  return mutation
}
