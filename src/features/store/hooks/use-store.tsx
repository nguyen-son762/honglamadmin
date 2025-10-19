import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LocaleDef } from '@/types/app.type'
import { toast } from 'sonner'
import {
  createEnStoreApi,
  createStoreApi,
  getStoreDetailApi,
  getStoresApi,
  removeStoreApi,
  updateStoreApi,
} from '../apis/stores.api'
import { CreateStoreReq, GetStoresParams } from '../types/stores.type'

export const useStores = (params: GetStoresParams) => {
  const query = useQuery({
    queryKey: ['useStores', params],
    queryFn: () => getStoresApi(params),
  })
  return query
}

export const useStoreDetail = (
  documentId?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['useStoreDetail', documentId, locale],
    queryFn: () => {
      if (documentId) return getStoreDetailApi(documentId, locale)
    },
    enabled: Boolean(documentId),
    gcTime: 0,
    throwOnError: false,
  })
  return query
}

export const useRemoveStore = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeStoreApi,
    onSuccess: () => {
      toast.success('Xoá cửa hàng thành công')
      queryClient.invalidateQueries({
        queryKey: ['useStores'],
      })
    },
  })

  return mutation
}

export const useCreateStore = () => {
  const mutation = useMutation({
    mutationFn: createStoreApi,
    onSuccess: () => {
      toast.success('Tạo cửa hàng thành công')
    },
  })

  return mutation
}

export const useCreateEnStore = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateStoreReq }) =>
      createEnStoreApi(id, data),
    onSuccess: () => {
      toast.success('Tạo sản phẩm thành công')
    },
  })

  return mutation
}

export const useUpdateStore = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateStoreReq }) =>
      updateStoreApi(id, data),
    onSuccess: () => {
      toast.success('Cập nhật cửa hàng thành công')
    },
  })

  return mutation
}
