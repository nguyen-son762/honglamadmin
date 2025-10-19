import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LocaleDef } from '@/types/app.type'
import { toast } from 'sonner'
import {
  createEnProductApi,
  createProductApi,
  getProductApi,
  getProductDetailApi,
  getProductVariantSKUApi,
  removeProductApi,
  updateProductApi,
} from '../apis/product.api'
import { CreateProductReq, GetProductParams } from '../types/product.type'

export const useProduct = (params: GetProductParams) => {
  const query = useQuery({
    queryKey: ['useProduct', params],
    queryFn: () => getProductApi(params),
  })
  return query
}

export const useProductDetail = (
  documentId?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['useProductDetail', documentId, locale],
    queryFn: () => {
      if (documentId) return getProductDetailApi(documentId, locale)
    },
    enabled: Boolean(documentId),
    gcTime: 0,
    throwOnError: false,
  })
  return query
}

export const useCreateProduct = () => {
  const mutation = useMutation({
    mutationFn: createProductApi,
    onSuccess: () => {
      toast.success('Tạo sản phẩm thành công')
    },
  })

  return mutation
}

export const useUpdateProduct = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateProductReq }) =>
      updateProductApi(id, data),
    onSuccess: () => {
      toast.success('Cập nhật sản phẩm thành công')
    },
  })

  return mutation
}

export const useCreateEnProduct = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateProductReq }) =>
      createEnProductApi(id, data),
    onSuccess: () => {
      toast.success('Tạo sản phẩm thành công')
    },
  })

  return mutation
}

export const useRemoveProduct = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeProductApi,
    onSuccess: () => {
      toast.success('Xoá sản phẩm thành công')
      queryClient.invalidateQueries({
        queryKey: ['useProduct'],
      })
    },
  })

  return mutation
}

export const useProductVariantSKU = (locale: LocaleDef = 'vi') => {
  const query = useQuery({
    queryKey: ['useProductVariantSKU', locale],
    queryFn: () => getProductVariantSKUApi({ page: 1, pageSize: 1000, locale }),
  })
  return query
}
