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
  createFaqCategoryApi,
  createFaqCategoryEnApi,
  getFaqCategoryApi,
  getFaqCategoryByTreeApi,
  getFaqCategoryDetailApi,
  removeFaqCategoryApi,
  updateFaqCategoryApi,
} from '@/features/faq/apis/faq-category.api'
import {
  CreateFaqCategoryReq,
  FaqCategoryDef,
  GetFaqCategoryParams,
} from '@/features/faq/types/faq-category.type'

export const useFaqCategory = (params: GetFaqCategoryParams) => {
  const query = useQuery({
    queryKey: ['useFaqCategory', params],
    queryFn: () => getFaqCategoryApi(params),
  })
  return query
}

export const useFaqCategoryByTree = (params: GetFaqCategoryParams) => {
  const query = useQuery({
    queryKey: ['useFaqCategoryByTree', params],
    queryFn: () => getFaqCategoryByTreeApi(params),
  })
  return query
}

export const useFaqCategoryDetail = (id?: string, locale: LocaleDef = 'vi') => {
  const query = useQuery({
    queryKey: ['useFaqCategoryDetail', id],
    queryFn: () => {
      if (id) {
        return getFaqCategoryDetailApi(id, locale)
      }
    },
    enabled: !!id,
  })
  return query
}

export const useGetInfinityFaqCategory = (locale: LocaleDef) => {
  const [query, setQuery] = useState('')
  const { pagination, reset } = useInfinityPagination()
  const [categoryList, setCategoryList] = useState<FaqCategoryDef[]>([])
  const { data, isPending, refetch, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery({
      queryKey: ['useGetInfinityFaqCategory', query, locale],
      queryFn: async ({ pageParam }) => {
        return getFaqCategoryApi({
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
    let result: FaqCategoryDef[] = []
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

export const useCreateFaqCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createFaqCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqCategory'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useCreateEnFaqCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateFaqCategoryReq }) =>
      createFaqCategoryEnApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqCategory'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useUpdateFaqCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateFaqCategoryReq }) =>
      updateFaqCategoryApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqCategory'] })
      toast.success('Cập nhật danh mục thành công')
    },
  })

  return mutation
}

export const useRemoveFaqCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeFaqCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useFaqCategory'] })
      toast.success('Xoá danh mục thành công')
    },
  })

  return mutation
}
