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
  createPostGroupApi,
  createPostGroupEnApi,
  getPostGroupApi,
  getPostGroupDetailApi,
  removePostGroupApi,
  updatePostGroupApi,
} from '@/features/post/apis/post-group.api'
import {
  CreatePostGroupReq,
  GetPostGroupParams,
  PostGroupDef,
} from '@/features/post/types/post-group.type'

export const usePostGroup = (params: GetPostGroupParams) => {
  const query = useQuery({
    queryKey: ['usePostGroup', params],
    queryFn: () => getPostGroupApi(params),
  })
  return query
}

export const usePostGroupDetail = (id?: string, locale: LocaleDef = 'vi') => {
  const query = useQuery({
    queryKey: ['usePostGroupDetail', id],
    queryFn: () => {
      if (id) {
        return getPostGroupDetailApi(id, locale)
      }
    },
    enabled: !!id,
  })
  return query
}

export const useGetInfinityPostGroup = (locale: LocaleDef) => {
  const [query, setQuery] = useState('')
  const { pagination, reset } = useInfinityPagination()
  const [groupList, setGroupList] = useState<PostGroupDef[]>([])
  const { data, isPending, refetch, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery({
      queryKey: ['useGetInfinityPostGroup', query, locale],
      queryFn: async ({ pageParam }) => {
        return getPostGroupApi({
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
    let result: PostGroupDef[] = []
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

export const useCreatePostGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createPostGroupApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usePostGroup'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useCreateEnPostGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreatePostGroupReq }) =>
      createPostGroupEnApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usePostGroup'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useUpdatePostGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreatePostGroupReq }) =>
      updatePostGroupApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usePostGroup'] })
      toast.success('Cập nhật danh mục thành công')
    },
  })

  return mutation
}

export const useRemovePostGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removePostGroupApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usePostGroup'] })
      toast.success('Xoá danh mục thành công')
    },
  })

  return mutation
}
