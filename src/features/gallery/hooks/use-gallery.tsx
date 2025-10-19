import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LocaleDef } from '@/types/app.type'
import { toast } from 'sonner'
import {
  createEnGalleryApi,
  createGalleryApi,
  getGalleryApi,
  getGalleryDetailApi,
  removeGalleryApi,
  updateGalleryApi,
} from '@/features/gallery/apis/gallery.api'
import {
  CreateGalleryReq,
  GetGalleryParams,
} from '@/features/gallery/types/gallery.type'

export const useGallery = (params: GetGalleryParams) => {
  const query = useQuery({
    queryKey: ['useGallery', params],
    queryFn: () => getGalleryApi(params),
  })
  return query
}

export const useGalleryDetail = (
  documentId?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['useGalleryDetail', documentId, locale],
    queryFn: () => {
      if (documentId) return getGalleryDetailApi(documentId, locale)
    },
    enabled: Boolean(documentId),
    gcTime: 0,
    throwOnError: false,
  })
  return query
}

export const useCreateGallery = () => {
  const mutation = useMutation({
    mutationFn: createGalleryApi,
    onSuccess: () => {
      toast.success('Tạo thư viện ảnh thành công')
    },
  })

  return mutation
}

export const useUpdateGallery = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateGalleryReq }) =>
      updateGalleryApi(id, data),
    onSuccess: () => {
      toast.success('Cập nhật thư viện ảnh thành công')
    },
  })

  return mutation
}

export const useCreateEnGallery = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateGalleryReq }) =>
      createEnGalleryApi(id, data),
    onSuccess: () => {
      toast.success('Tạo thư viện ảnh thành công')
    },
  })

  return mutation
}

export const useRemoveGallery = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removeGalleryApi,
    onSuccess: () => {
      toast.success('Xoá thư viện ảnh thành công')
      queryClient.invalidateQueries({
        queryKey: ['useGallery'],
      })
    },
  })

  return mutation
}
