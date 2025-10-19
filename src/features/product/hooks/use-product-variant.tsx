import { useEffect, useState } from 'react'
import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { LocaleDef } from '@/types/app.type'
import useInfinityPagination from '@/hooks/use-infinity-pagination'
import {
  getProductVariantsApi,
  updateProductVariantApi,
} from '@/features/product/apis/product.api'
import {
  ProductVariantDef,
  ProductVariantUpdateFormData,
} from '@/features/product/types/product.type'

export const useGetInfinityProductVariant = (
  locale = 'vi',
  productId?: number
) => {
  const [query, setQuery] = useState('')
  const { pagination, reset } = useInfinityPagination()
  const [productVariantList, setProductVariantList] = useState<
    ProductVariantDef[]
  >([])
  const { data, isPending, refetch, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery({
      queryKey: [
        'getInfinityProductVariants',
        pagination.page,
        pagination.pageSize,
        query,
      ],
      queryFn: async ({ pageParam }) => {
        return getProductVariantsApi({
          ...pagination,
          name: query.trim() || undefined,
          page: pageParam,
          locale: locale,
          productId,
        })
      },
      initialData: undefined,
      getNextPageParam: (data) =>
        data.meta.pagination.page < data.meta.pagination.pageCount &&
        data.data.length > 0
          ? data.meta.pagination.page + 1
          : undefined,
      initialPageParam: 1,
    })
  const onSearch = (value: string) => {
    setQuery(value)
    reset()
  }
  useEffect(() => {
    let result: ProductVariantDef[] = []
    const pages = data?.pages
    if (pages) {
      pages.forEach((page) => {
        result = result.concat(page.data)
      })
    }
    setProductVariantList(result)
  }, [data?.pages])
  const isEmpty = productVariantList.length === 0 && !isFetching

  return {
    data,
    productVariantList,
    isPending,
    hasNextPage,
    isFetching,
    isEmpty,
    refetch,
    fetchNextPage,
    onSearch,
  }
}

export const useGetProductVariants = (params: {
  locale?: LocaleDef
  page: number
  pageSize: number
  name?: string
  isGetAll?: boolean
}) => {
  const { data, isPending, refetch } = useQuery({
    queryKey: ['getProductVariants', params.page, params.pageSize, params.name],
    queryFn: async () => {
      return getProductVariantsApi({
        ...params,
        name: params.name?.trim() || undefined,
        locale: params.locale || 'vi',
        isGetAll: params.isGetAll,
      })
    },
    initialData: undefined,
  })

  return {
    data,
    isPending,
    refetch,
  }
}

export const useUpdateProductVariant = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (params: {
      id: string
      data: ProductVariantUpdateFormData
    }) => {
      return updateProductVariantApi(params.id, params.data)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['getProductVariants'],
      })
    },
  })
}
