import qs from 'qs'
import api from '@/api/api'
import {
  CreateFolderReq,
  FolderDef,
  FolderStructureDef,
} from '@/features/media-library/types/folder.type'

export const getFolderApi = (
  parentId?: number | null
): Promise<{ data: FolderDef[] }> => {
  const query = qs.stringify(
    {
      sort: 'createdAt:DESC',
      page: 1,
      pageSize: 10,
      pagination: {
        pageSize: -1,
      },
      filters: {
        $and: [
          {
            parent: {
              id: parentId
                ? parentId
                : {
                    $null: true,
                  },
            },
          },
        ],
      },
    },
    {
      encodeValuesOnly: true, // encode only values, not keys
    }
  )

  return api.get(`/upload/folders?${query}`)
}

export const getFolderDetail = (
  folderId: number
): Promise<{ data: FolderDef }> => {
  return api.get(
    `/upload/folders/${folderId}?populate[parent][populate][parent]=*`
  )
}

export const createFolderApi = (req: CreateFolderReq) => {
  return api.post(`/upload/folders`, req)
}

export const updateFolderApi = (id: number, req: CreateFolderReq) => {
  return api.put(`/upload/folders/${id}`, req)
}

export const getFolderStructureApi = (): Promise<{
  data: FolderStructureDef[]
}> => {
  return api.get(`/upload/folder-structure`)
}
