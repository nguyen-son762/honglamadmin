import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreateVideoReq,
  GetVideoParams,
  VideoDef,
} from '@/features/video/types/video.type'
import { LocaleDef } from '../../../types/app.type'

export const getVideoApi = (
  params: GetVideoParams
): Promise<PaginationResponseDef<VideoDef>> => {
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

  return api.get(`/videos?${query}`)
}

export const getVideoDetailApi = async (
  documentId: string,
  locale: LocaleDef
): Promise<VideoDef> => {
  const query = qs.stringify(
    {
      populate: {
        categories: {
          populate: '*',
        },
        localizations: {
          populate: '*',
        },
        seo: {
          populate: '*',
        },
        thumbnail: {
          populate: '*',
        },
        groups: {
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

  const res = await api.get(`/videos/${documentId}?${query}`)
  return res?.data
}

export const createVideoApi = (data: CreateVideoReq) => {
  return api.post('/videos', {
    data,
  })
}

export const updateVideoApi = (id: string, data: CreateVideoReq) => {
  return api.put(`/videos/${id}`, {
    data,
  })
}

export const createEnVideoApi = (id: string, data: CreateVideoReq) => {
  return api.put(`/videos/${id}?locale=en`, {
    data,
  })
}

export const removeVideoApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(`/videos/${documentId}${locale ? `?locale=${locale}` : ''}`)
}
