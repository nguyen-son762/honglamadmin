import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LocaleDef } from '@/types/app.type'
import { toast } from 'sonner'
import {
  createEnVideoApi,
  createVideoApi,
  getVideoApi,
  getVideoDetailApi,
  removeVideoApi,
  updateVideoApi,
} from '@/features/video/apis/video.api'
import {
  CreateVideoReq,
  GetVideoParams,
} from '@/features/video/types/video.type'

export const useVideo = (params: GetVideoParams) => {
  const query = useQuery({
    queryKey: ['useVideo', params],
    queryFn: () => getVideoApi(params),
  })
  return query
}

export const useVideoDetail = (
  documentId?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['useVideoDetail', documentId, locale],
    queryFn: () => {
      if (documentId) return getVideoDetailApi(documentId, locale)
    },
    enabled: Boolean(documentId),
    gcTime: 0,
    throwOnError: false,
  })
  return query
}

export const useCreateVideo = () => {
  const mutation = useMutation({
    mutationFn: createVideoApi,
    onSuccess: () => {
      toast.success('Tạo video thành công')
    },
  })

  return mutation
}

export const useUpdateVideo = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateVideoReq }) =>
      updateVideoApi(id, data),
    onSuccess: () => {
      toast.success('Cập nhật video thành công')
    },
  })

  return mutation
}

export const useCreateEnVideo = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateVideoReq }) =>
      createEnVideoApi(id, data),
    onSuccess: () => {
      toast.success('Tạo video thành công')
    },
  })

  return mutation
}

export const useRemoveVideo = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeVideoApi,
    onSuccess: () => {
      toast.success('Xoá video thành công')
      queryClient.invalidateQueries({
        queryKey: ['useVideo'],
      })
    },
  })

  return mutation
}
