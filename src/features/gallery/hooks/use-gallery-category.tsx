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
  createGalleryCategoryApi,
  createGalleryCategoryEnApi,
  getGalleryCategoryApi,
  getGalleryCategoryByTreeApi,
  getGalleryCategoryDetailApi,
  removeGalleryCategoryApi,
  updateGalleryCategoryApi,
} from '@/features/gallery/apis/gallery-category.api'
import {
  CreateGalleryCategoryReq,
  GalleryCategoryDef,
  GetGalleryCategoryParams,
} from '@/features/gallery/types/gallery-category.type'

export const useGalleryCategory = (params: GetGalleryCategoryParams) => {
  const query = useQuery({
    queryKey: ['useGalleryCategory', params],
    queryFn: () => getGalleryCategoryApi(params),
  })
  return query
}

export const useGalleryCategoryByTree = (params: GetGalleryCategoryParams) => {
  const query = useQuery({
    queryKey: ['useGalleryCategoryByTree', params],
    queryFn: () => getGalleryCategoryByTreeApi(params),
  })
  return query
}

export const useGalleryCategoryDetail = (
  id?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['useGalleryCategoryDetail', id],
    queryFn: () => {
      if (id) {
        return getGalleryCategoryDetailApi(id, locale)
      }
    },
    enabled: !!id,
  })
  return query
}

export const useGetInfinityGalleryCategory = (locale: LocaleDef) => {
  const [query, setQuery] = useState('')
  const { pagination, reset } = useInfinityPagination()
  const [categoryList, setCategoryList] = useState<GalleryCategoryDef[]>([])
  const { data, isPending, refetch, fetchNextPage, hasNextPage, isFetching } =
    useInfiniteQuery({
      queryKey: ['useGetInfinityGalleryCategory', query, locale],
      queryFn: async ({ pageParam }) => {
        return getGalleryCategoryApi({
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
    let result: GalleryCategoryDef[] = []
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

export const useCreateGalleryCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createGalleryCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryCategory'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useCreateEnGalleryCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: CreateGalleryCategoryReq
    }) => createGalleryCategoryEnApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryCategory'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useUpdateGalleryCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string
      data: CreateGalleryCategoryReq
    }) => updateGalleryCategoryApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryCategory'] })
      toast.success('Cập nhật danh mục thành công')
    },
  })

  return mutation
}

export const useRemoveGalleryCategory = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeGalleryCategoryApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGalleryCategory'] })
      toast.success('Xoá danh mục thành công')
    },
  })

  return mutation
}
