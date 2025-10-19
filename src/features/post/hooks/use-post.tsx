import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { LocaleDef } from '@/types/app.type'
import { toast } from 'sonner'
import {
  createEnPostApi,
  createPostApi,
  getPostApi,
  getPostDetailApi,
  removePostApi,
  updatePostApi,
} from '@/features/post/apis/post.api'
import { CreatePostReq, GetPostParams } from '@/features/post/types/post.type'

export const usePost = (params: GetPostParams) => {
  const query = useQuery({
    queryKey: ['usePost', params],
    queryFn: () => getPostApi(params),
  })
  return query
}

export const usePostDetail = (
  documentId?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['usePostDetail', documentId, locale],
    queryFn: () => {
      if (documentId) return getPostDetailApi(documentId, locale)
    },
    enabled: Boolean(documentId),
    gcTime: 0,
    throwOnError: false,
  })
  return query
}

export const useCreatePost = () => {
  const mutation = useMutation({
    mutationFn: createPostApi,
    onSuccess: () => {
      toast.success('Tạo bài viết thành công')
    },
  })

  return mutation
}

export const useUpdatePost = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreatePostReq }) =>
      updatePostApi(id, data),
    onSuccess: () => {
      toast.success('Cập nhật bài viết thành công')
    },
  })

  return mutation
}

export const useCreateEnPost = () => {
  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreatePostReq }) =>
      createEnPostApi(id, data),
    onSuccess: () => {
      toast.success('Tạo bài viết thành công')
    },
  })

  return mutation
}

export const useRemovePost = () => {
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: removePostApi,
    onSuccess: () => {
      toast.success('Xoá bài viết thành công')
      queryClient.invalidateQueries({
        queryKey: ['usePost'],
      })
    },
  })

  return mutation
}
