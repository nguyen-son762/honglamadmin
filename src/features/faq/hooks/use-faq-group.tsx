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
  createFaqGroupApi,
  createFaqGroupEnApi,
  getFaqGroupApi,
  getFaqGroupDetailApi,
  removeFaqGroupApi,
  updateFaqGroupApi,
} from '@/features/faq/apis/faq-group.api'
import {
  CreateFaqGroupReq,
  FaqGroupDef,
  GetFaqGroupParams,
} from '@/features/faq/types/faq-group.type'

export const useFaqGroup = (params: GetFaqGroupParams) => {
  const query = useQuery({
    queryKey: ['useFaqGroup', params],
    queryFn: () => getFaqGroupApi(params),
  })
  return query
}

export const useFaqGroupDetail = (id?: string, locale: LocaleDef = 'vi') => {
  const query = useQuery({
    queryKey: ['useFaqGroupDetail', id],
    queryFn: () => {
      if (id) {
        return getFaqGroupDetailApi(id, locale)
      }
    },
    enabled: !!id,
  })
  return query
}

export const useGetInfinityFaqGroup = (locale: LocaleDef) => {
  const [query, setQuery] = useState('')
  const { pagination, reset } = useInfinityPagination()
  const [groupList, setGroupList] = useState<FaqGroupDef[]>([])
  const { data, isPending, refetch, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery({
      queryKey: ['useGetInfinityFaqGroup', query, locale],
      queryFn: async ({ pageParam }) => {
        return getFaqGroupApi({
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
    let result: FaqGroupDef[] = []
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

export const useCreateFaqGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createFaqGroupApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqGroup'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useCreateEnFaqGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateFaqGroupReq }) =>
      createFaqGroupEnApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqGroup'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useUpdateFaqGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateFaqGroupReq }) =>
      updateFaqGroupApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqGroup'] })
      toast.success('Cập nhật danh mục thành công')
    },
  })

  return mutation
}

export const useRemoveFaqGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeFaqGroupApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqGroup'] })
      toast.success('Xoá danh mục thành công')
    },
  })

  return mutation
}
