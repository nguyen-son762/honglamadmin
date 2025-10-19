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
  createVideoCategoryApi,
  createVideoCategoryEnApi,
  getVideoCategoryApi,
  getVideoCategoryByTreeApi,
  getVideoCategoryDetailApi,
  removeVideoCategoryApi,
  updateVideoCategoryApi,
} from '@/features/video/apis/video-category.api'
import {
  CreateVideoCategoryReq,
  GetVideoCategoryParams,
  VideoCategoryDef,
} from '@/features/video/types/video-category.type'

export const useVideoCategory = (params: GetVideoCategoryParams) => {
  const query = useQuery({
    queryKey: ['useVideoCategory', params],
    queryFn: () => getVideoCategoryApi(params),
  })
  return query
}

export const useVideoCategoryByTree = (params: GetVideoCategoryParams) => {
  const query = useQuery({
    queryKey: ['useVideoCategoryByTree', params],
    queryFn: () => getVideoCategoryByTreeApi(params),
  })
  return query
}

export const useVideoCategoryDetail = (
  id?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['useVideoCategoryDetail', id],
    queryFn: () => {
      if (id) {
        return getVideoCategoryDetailApi(id, locale)
      }
    },
    enabled: !!id,
  })
  return query
}

export const useGetInfinityVideoCategory = (locale: LocaleDef) => {
  const [query, setQuery] = useState('')
  const { pagination, reset } = useInfinityPagination()
  const [categoryList, setCategoryList] = useState<VideoCategoryDef[]>([])
  const { data, isPending, refetch, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery({
      queryKey: ['useGetInfinityVideoCategory', query, locale],
      queryFn: async ({ pageParam }) => {
        return getVideoCategoryApi({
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
    let result: VideoCategoryDef[] = []
    const pages = data?.pages
    if (pages) {
      pages.forEach((page) => {
        result = result.concat(page.data)
      })
    }
    setCategoryList(result)
  }, [data?.pages])
  const isEmpty = categoryList.length === 0 && !isFetching
  return {
    data,
    categoryList,
    isPending,
    hasNextPage,
    isFetching,
    isEmpty,
    refetch,
    fetchNextPage,
    onSearch,
  }
}

export const useCreateVideoCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createVideoCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useVideoCategory'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useCreateEnVideoCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateVideoCategoryReq }) =>
      createVideoCategoryEnApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useVideoCategory'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useUpdateVideoCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateVideoCategoryReq }) =>
      updateVideoCategoryApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useVideoCategory'] })
      toast.success('Cập nhật danh mục thành công')
    },
  })

  return mutation
}

export const useRemoveVideoCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeVideoCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useVideoCategory'] })
      toast.success('Xoá danh mục thành công')
    },
  })

  return mutation
}
