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
  createProductCategoryApi,
  createProductCategoryEnApi,
  getProductCategoryApi,
  getProductCategoryByTreeApi,
  getProductCategoryDetailApi,
  removeProductCategoryApi,
  updateProductCategoryApi,
} from '@/features/product/apis/product-category.api'
import {
  CreateProductCategoryReq,
  GetProductCategoryParams,
  ProductCategoryDef,
} from '@/features/product/types/product-category.type'

export const useProductCategory = (params: GetProductCategoryParams) => {
  const query = useQuery({
    queryKey: ['useProductCategory', params],
    queryFn: () => getProductCategoryApi(params),
  })
  return query
}

export const useProductCategoryByTree = (params: GetProductCategoryParams) => {
  const query = useQuery({
    queryKey: ['useProductCategoryByTree', params],
    queryFn: () => getProductCategoryByTreeApi(params),
  })
  return query
}

export const useProductCategoryDetail = (
  id?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['useProductCategoryDetail', id],
    queryFn: () => {
      if (id) {
        return getProductCategoryDetailApi(id, locale)
      }
    },
    enabled: !!id,
  })
  return query
}

export const useGetInfinityProductCategory = (locale: LocaleDef) => {
  const [query, setQuery] = useState('')
  const { pagination, reset } = useInfinityPagination()
  const [categoryList, setCategoryList] = useState<ProductCategoryDef[]>([])
  const { data, isPending, refetch, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery({
      queryKey: [
        'useGetInfinityProductCategory',
        query,
        locale,
        pagination.pageSize,
      ],
      queryFn: async ({ pageParam }) => {
        return getProductCategoryApi({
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
    let result: ProductCategoryDef[] = []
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

export const useCreateProductCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createProductCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useProductCategory'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useCreateEnProductCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: CreateProductCategoryReq
    }) => createProductCategoryEnApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useProductCategory'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useUpdateProductCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: CreateProductCategoryReq
    }) => updateProductCategoryApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useProductCategory'] })
      toast.success('Cập nhật danh mục thành công')
    },
  })

  return mutation
}

export const useRemoveProductCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeProductCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useProductCategory'] })
      toast.success('Xoá danh mục thành công')
    },
  })

  return mutation
}
