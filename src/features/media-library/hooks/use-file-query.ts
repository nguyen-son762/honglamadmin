import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import api from '@/api/api'
import { MESSAGES } from '@/constants/app.constant'
import {
  getFileApi,
  removeFileApi,
  removeMultipleFileApi,
  updateFileApi,
} from '@/features/media-library/apis/file.api'
import {
  GetFileReq,
  UploadFileReq,
} from '@/features/media-library/types/file.type'

export const useUploadFile = () => {
  const [progress, setProgress] = useState(0)
  const mutation = useMutation({
    mutationFn: (req: UploadFileReq) => {
      const formData = new FormData()
      formData.append('files', req.files)
      formData.append('fileInfo', JSON.stringify(req.fileInfo))
      return api.postForm('/upload', formData, {
        onUploadProgress: (ev) => {
          if (ev.total) {
            setProgress(Math.round((ev.loaded * 100) / ev.total))
          }
        },
      })
    },
    onSuccess: () => {},
    onError: () => {
      toast.error(MESSAGES.ERROR)
    },
  })

  return { ...mutation, progress }
}

export const useGetFiles = (req: GetFileReq) => {
  return useQuery({
    queryKey: ['useGetFiles', req],
    queryFn: async () => getFileApi(req),
  })
}

export const useUpdateFile = () => {
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number
      data: Pick<UploadFileReq, 'fileInfo'>
    }) => updateFileApi(id, data),
    onSuccess: () => {},
    onError: () => {
      toast.error(MESSAGES.ERROR)
    },
  })
}

export const useRemoveFile = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (id: number) => removeFileApi(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['useGetFiles'] })
      toast.success('Xoá file thành công')
    },
    onError: () => {
      toast.error(MESSAGES.ERROR)
    },
  })
}

export const useRemoveMultipleFile = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({
      fileIds,
      folderIds,
    }: {
      fileIds: number[]
      folderIds: number[]
    }) => removeMultipleFileApi(fileIds, folderIds),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['useGetFiles'],
      })
      queryClient.invalidateQueries({
        queryKey: ['useGetFolders'],
      })
      toast.success('Xoá thành công')
    },
    onError: () => {
      toast.error(MESSAGES.ERROR)
    },
  })
}
