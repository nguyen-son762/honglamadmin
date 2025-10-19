import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import get from 'lodash.get'
import { toast } from 'sonner'
import { MESSAGES } from '@/constants/app.constant'
import {
  createFolderApi,
  getFolderApi,
  getFolderDetail,
  getFolderStructureApi,
  updateFolderApi,
} from '@/features/media-library/apis/folder.api'
import {
  CreateFolderReq,
  UpdateFolderReq,
} from '@/features/media-library/types/folder.type'

export const useGetFolders = (parentId?: number | null) => {
  return useQuery({
    queryKey: ['useGetFolders', parentId],
    queryFn: async () => getFolderApi(parentId),
  })
}

export const useGetFolderDetail = (id?: number) => {
  return useQuery({
    queryKey: ['useGetFolderDetail', id],
    queryFn: async () => {
      if (id) {
        return getFolderDetail(id)
      }
    },
    enabled: !!id,
  })
}

export const useCreateFolder = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (req: CreateFolderReq) => createFolderApi(req),
    onSuccess: (_, variables: CreateFolderReq) => {
      if (variables.parent) {
        queryClient.invalidateQueries({
          queryKey: ['useGetFolders', variables.parent],
        })
      } else {
        queryClient.invalidateQueries({
          queryKey: ['useGetFolders'],
        })
      }
      toast.success('Tạo thư mục thành công')
    },
    onError: (err) => {
      if (
        get(err, 'response.data.error.message') ===
        'A folder with this name already exists'
      ) {
        toast.error('Thư mục đã tồn tại')
        return
      }
      toast.error(MESSAGES.ERROR)
    },
  })
}

export const useUpdateFolder = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (data: UpdateFolderReq) => {
      return updateFolderApi(data.id, data.data)
    },
    onSuccess: (_, variables: UpdateFolderReq) => {
      if (variables.data.parent) {
        queryClient.invalidateQueries({
          queryKey: ['useGetFolders', variables.id],
        })
      } else {
        queryClient.invalidateQueries({
          queryKey: ['useGetFolders'],
        })
      }
      toast.success('Tạo thư mục thành công')
    },
    onError: (err) => {
      if (
        get(err, 'response.data.error.message') ===
        'A folder with this name already exists'
      ) {
        toast.error('Thư mục đã tồn tại')
        return
      }
      toast.error(MESSAGES.ERROR)
    },
  })
}

export const useGetFolderStructure = () => {
  return useQuery({
    queryKey: ['useGetFolderStructure'],
    queryFn: async () => getFolderStructureApi(),
  })
}
