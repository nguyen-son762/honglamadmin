import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LocaleDef } from '@/types/app.type'
import { toast } from 'sonner'
import {
  createEnFaqApi,
  createFaqApi,
  getFaqApi,
  getFaqDetailApi,
  removeFaqApi,
  updateFaqApi,
} from '@/features/faq/apis/faq.api'
import { CreateFaqReq, GetFaqParams } from '@/features/faq/types/faq.type'

export const useFaq = (params: GetFaqParams) => {
  const query = useQuery({
    queryKey: ['useFaq', params],
    queryFn: () => getFaqApi(params),
  })
  return query
}

export const useFaqDetail = (documentId?: string, locale: LocaleDef = 'vi') => {
  const query = useQuery({
    queryKey: ['useFaqDetail', documentId, locale],
    queryFn: () => {
      if (documentId) return getFaqDetailApi(documentId, locale)
    },
    enabled: Boolean(documentId),
    gcTime: 0,
    throwOnError: false,
  })
  return query
}

export const useCreateFaq = () => {
  const mutation = useMutation({
    mutationFn: createFaqApi,
    onSuccess: () => {
      toast.success('Tạo FAQ thành công')
    },
  })

  return mutation
}

export const useUpdateFaq = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateFaqReq }) =>
      updateFaqApi(id, data),
    onSuccess: () => {
      toast.success('Cập nhật FAQ thành công')
    },
  })

  return mutation
}

export const useCreateEnFaq = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateFaqReq }) =>
      createEnFaqApi(id, data),
    onSuccess: () => {
      toast.success('Tạo FAQ thành công')
    },
  })

  return mutation
}

export const useRemoveFaq = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeFaqApi,
    onSuccess: () => {
      toast.success('Xoá FAQ thành công')
      queryClient.invalidateQueries({
        queryKey: ['useFaq'],
      })
    },
  })

  return mutation
}
