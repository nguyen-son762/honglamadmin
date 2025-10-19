import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreateVideoGroupReq,
  GetVideoGroupParams,
  VideoGroupDef,
} from '@/features/video/types/video-group.type'

export const getVideoGroupApi = (
  params: GetVideoGroupParams
): Promise<PaginationResponseDef<VideoGroupDef>> => {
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

  return api.get(`/video-groups?${query}`)
}

export const getVideoGroupDetailApi = async (
  id: string,
  locale: LocaleDef
): Promise<VideoGroupDef> => {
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
  const res = await api.get(`/video-groups/${id}?${query}`)
  return res.data ?? null
}

export const createVideoGroupApi = (data: CreateVideoGroupReq) => {
  return api.post('/video-groups', {
    data,
  })
}

export const createVideoGroupEnApi = (
  id: string,
  data: CreateVideoGroupReq
) => {
  return api.put(`/video-groups/${id}?locale=en`, {
    data,
  })
}

export const updateVideoGroupApi = (id: string, data: CreateVideoGroupReq) => {
  return api.put(`/video-groups/${id}`, {
    data,
  })
}

export const removeVideoGroupApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/video-groups/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
