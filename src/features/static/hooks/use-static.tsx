import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LocaleDef } from '@/types/app.type'
import { toast } from 'sonner'
import {
  createEnStaticApi,
  createStaticApi,
  getStaticApi,
  getStaticDetailApi,
  removeStaticApi,
  updateStaticApi,
} from '@/features/static/apis/static.api'
import {
  CreateStaticReq,
  GetStaticParams,
} from '@/features/static/types/static.type'

export const useStatic = (params: GetStaticParams) => {
  const query = useQuery({
    queryKey: ['useStatic', params],
    queryFn: () => getStaticApi(params),
  })
  return query
}

export const useStaticDetail = (
  documentId?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['useStaticDetail', documentId, locale],
    queryFn: () => {
      if (documentId) return getStaticDetailApi(documentId, locale)
    },
    enabled: Boolean(documentId),
    gcTime: 0,
    throwOnError: false,
  })
  return query
}

export const useCreateStatic = () => {
  const mutation = useMutation({
    mutationFn: createStaticApi,
    onSuccess: () => {
      toast.success('Tạo bài viết thành công')
    },
  })

  return mutation
}

export const useUpdateStatic = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateStaticReq }) =>
      updateStaticApi(id, data),
    onSuccess: () => {
      toast.success('Cập nhật bài viết thành công')
    },
  })

  return mutation
}

export const useCreateEnStatic = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateStaticReq }) =>
      createEnStaticApi(id, data),
    onSuccess: () => {
      toast.success('Tạo bài viết thành công')
    },
  })

  return mutation
}

export const useRemoveStatic = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeStaticApi,
    onSuccess: () => {
      toast.success('Xoá bài viết thành công')
      queryClient.invalidateQueries({
        queryKey: ['useStatic'],
      })
    },
  })

  return mutation
}
