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
  createVideoGroupApi,
  createVideoGroupEnApi,
  getVideoGroupApi,
  getVideoGroupDetailApi,
  removeVideoGroupApi,
  updateVideoGroupApi,
} from '@/features/video/apis/video-group.api'
import {
  CreateVideoGroupReq,
  GetVideoGroupParams,
  VideoGroupDef,
} from '@/features/video/types/video-group.type'

export const useVideoGroup = (params: GetVideoGroupParams) => {
  const query = useQuery({
    queryKey: ['useVideoGroup', params],
    queryFn: () => getVideoGroupApi(params),
  })
  return query
}

export const useVideoGroupDetail = (id?: string, locale: LocaleDef = 'vi') => {
  const query = useQuery({
    queryKey: ['useVideoGroupDetail', id],
    queryFn: () => {
      if (id) {
        return getVideoGroupDetailApi(id, locale)
      }
    },
    enabled: !!id,
  })
  return query
}

export const useGetInfinityVideoGroup = (locale: LocaleDef) => {
  const [query, setQuery] = useState('')
  const { pagination, reset } = useInfinityPagination()
  const [groupList, setGroupList] = useState<VideoGroupDef[]>([])
  const { data, isPending, refetch, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery({
      queryKey: ['useGetInfinityVideoGroup', query, locale],
      queryFn: async ({ pageParam }) => {
        return getVideoGroupApi({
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
    let result: VideoGroupDef[] = []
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

export const useCreateVideoGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createVideoGroupApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useVideoGroup'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useCreateEnVideoGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateVideoGroupReq }) =>
      createVideoGroupEnApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useVideoGroup'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useUpdateVideoGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateVideoGroupReq }) =>
      updateVideoGroupApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useVideoGroup'] })
      toast.success('Cập nhật danh mục thành công')
    },
  })

  return mutation
}

export const useRemoveVideoGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeVideoGroupApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useVideoGroup'] })
      toast.success('Xoá danh mục thành công')
    },
  })

  return mutation
}
