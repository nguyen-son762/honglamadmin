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
  createPostCategoryApi,
  createPostCategoryEnApi,
  getPostCategoryApi,
  getPostCategoryByTreeApi,
  getPostCategoryDetailApi,
  removePostCategoryApi,
  updatePostCategoryApi,
} from '@/features/post/apis/post-category.api'
import {
  CreatePostCategoryReq,
  GetPostCategoryParams,
  PostCategoryDef,
} from '@/features/post/types/post-category.type'

export const usePostCategory = (params: GetPostCategoryParams) => {
  const query = useQuery({
    queryKey: ['usePostCategory', params],
    queryFn: () => getPostCategoryApi(params),
  })
  return query
}

export const usePostCategoryByTree = (params: GetPostCategoryParams) => {
  const query = useQuery({
    queryKey: ['usePostCategoryByTree', params],
    queryFn: () => getPostCategoryByTreeApi(params),
  })
  return query
}

export const usePostCategoryDetail = (
  id?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['usePostCategoryDetail', id],
    queryFn: () => {
      if (id) {
        return getPostCategoryDetailApi(id, locale)
      }
    },
    enabled: !!id,
  })
  return query
}

export const useGetInfinityPostCategory = (locale: LocaleDef) => {
  const [query, setQuery] = useState('')
  const { pagination, reset } = useInfinityPagination()
  const [categoryList, setCategoryList] = useState<PostCategoryDef[]>([])
  const { data, isPending, refetch, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery({
      queryKey: ['useGetInfinityPostCategory', query, locale],
      queryFn: async ({ pageParam }) => {
        return getPostCategoryApi({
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
    let result: PostCategoryDef[] = []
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

export const useCreatePostCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createPostCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usePostCategory'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useCreateEnPostCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreatePostCategoryReq }) =>
      createPostCategoryEnApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usePostCategory'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useUpdatePostCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreatePostCategoryReq }) =>
      updatePostCategoryApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usePostCategory'] })
      toast.success('Cập nhật danh mục thành công')
    },
  })

  return mutation
}

export const useRemovePostCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removePostCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['usePostCategory'] })
      toast.success('Xoá danh mục thành công')
    },
  })

  return mutation
}
