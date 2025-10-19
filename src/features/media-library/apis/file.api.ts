import { PaginationResponse } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  FileDef,
  GetFileReq,
  UploadFileReq,
} from '@/features/media-library/types/file.type'

export const uploadFileApi = (req: UploadFileReq) => {
  const formData = new FormData()
  formData.append('files', req.files)
  formData.append('fileInfo', JSON.stringify(req.fileInfo))
  return api.postForm('/upload', formData)
}

export const updateFileApi = (
  id: number,
  req: Pick<UploadFileReq, 'fileInfo'>
) => {
  return api.post(`/upload?id=${id}`, req)
}

export const getFileApi = (
  req: GetFileReq
): Promise<PaginationResponse<FileDef>> => {
  const query = qs.stringify(
    {
      sort: req.sort,
      pagination: {
        page: req.page,
        pageSize: req.pageSize,
      },
    },
    { encodeValuesOnly: true }
  ) // 👈 optional: gọn hơn
  return api.get(`/media?${query}`)
}

export const removeFileApi = (id: number) => {
  return api.delete(`/upload/files/${id}`)
}

export const removeMultipleFileApi = (
  fileIds: number[],
  folderIds: number[]
) => {
  return api.post(`/upload/actions/bulk-delete`, {
    fileIds,
    folderIds,
  })
}
