import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LocaleDef } from '@/types/app.type'
import { toast } from 'sonner'
import {
  createProductGroupApi,
  createProductGroupEnApi,
  getProductGroupApi,
  getProductGroupDetailApi,
  removeProductGroupApi,
  updateProductGroupApi,
} from '../apis/product-group.api'
import {
  CreateProductGroupReq,
  GetProductGroupParams,
} from '../types/product-group.type'

export const useProductGroup = (params: GetProductGroupParams) => {
  const query = useQuery({
    queryKey: ['useProductGroup', params],
    queryFn: () => getProductGroupApi(params),
  })
  return query
}

export const useProductGroupDetail = (
  id?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['useProductGroupDetail', id],
    queryFn: () => {
      if (id) {
        return getProductGroupDetailApi(id, locale)
      }
    },
    enabled: !!id,
  })
  return query
}

export const useCreateProductGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createProductGroupApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useProductGroup'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useCreateEnProductGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateProductGroupReq }) =>
      createProductGroupEnApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useProductGroup'] })
      toast.success('Tạo danh mục thành công')
    },
  })

  return mutation
}

export const useUpdateProductGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateProductGroupReq }) =>
      updateProductGroupApi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useProductGroup'] })
      toast.success('Cập nhật danh mục thành công')
    },
  })

  return mutation
}

export const useRemoveProductGroup = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeProductGroupApi,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useProductGroup'] })
      toast.success('Xoá danh mục thành công')
    },
  })

  return mutation
}
