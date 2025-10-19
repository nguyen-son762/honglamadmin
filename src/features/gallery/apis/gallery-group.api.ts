import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreateGalleryGroupReq,
  GalleryGroupDef,
  GetGalleryGroupParams,
} from '@/features/gallery/types/gallery-group.type'

export const getGalleryGroupApi = (
  params: GetGalleryGroupParams
): Promise<PaginationResponseDef<GalleryGroupDef>> => {
  const query = qs.stringify(
    {
      sort: {
        createdAt: 'desc',
      },
      populate: '*',
      pagination: {
        page: params.page,
        pageSize: params.pageSize,
      },
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/gallary-groups?${query}`)
}

export const getGalleryGroupDetailApi = async (
  id: string,
  locale: LocaleDef
): Promise<GalleryGroupDef> => {
  const query = qs.stringify(
    {
      populate: {
        localizations: {
          populate: '*',
        },
        seo: {
          populate: '*',
        },
        thumbnail: {
          populate: '*',
        },
      },
      pagination: {
        page: 1,
        pageSize: 1, // only fetch the first one
      },
      locale,
    },
    { encodeValuesOnly: true }
  )
  const res = await api.get(`/gallary-groups/${id}?${query}`)
  return res.data ?? null
}

export const createGalleryGroupApi = (data: CreateGalleryGroupReq) => {
  return api.post('/gallary-groups', {
    data,
  })
}

export const createGalleryGroupEnApi = (
  id: string,
  data: CreateGalleryGroupReq
) => {
  return api.put(`/gallary-groups/${id}?locale=en`, {
    data,
  })
}

export const updateGalleryGroupApi = (
  id: string,
  data: CreateGalleryGroupReq
) => {
  return api.put(`/gallary-groups/${id}`, {
    data,
  })
}

export const removeGalleryGroupApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/gallary-groups/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
