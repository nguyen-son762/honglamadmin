import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreateVideoCategoryReq,
  GetVideoCategoryParams,
  VideoCategoryDef,
} from '@/features/video/types/video-category.type'

export const getVideoCategoryApi = (
  params: GetVideoCategoryParams
): Promise<PaginationResponseDef<VideoCategoryDef>> => {
  const query = qs.stringify(
    {
      sort: {
        createdAt: 'desc',
      },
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
        parent: {
          populate: '*',
        },
      },
      filters: params.isGetAll
        ? undefined
        : !params.parent
          ? {
              parent: {
                id: {
                  $null: true,
                },
              },
            }
          : {
              parent: {
                documentId: {
                  ['$eq']: params.parent,
                },
              },
            },
      pagination: {
        page: params.page,
        pageSize: params.pageSize,
      },
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/video-categories?${query}`)
}

export const getVideoCategoryByTreeApi = (
  params: GetVideoCategoryParams
): Promise<PaginationResponseDef<VideoCategoryDef>> => {
  const query = qs.stringify(
    {
      sort: {
        createdAt: 'desc',
      },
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
        parent: {
          populate: '*',
        },
      },
      pagination: {
        page: params.page,
        pageSize: params.pageSize,
      },
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/video-categories?${query}`)
}

export const getVideoCategoryDetailApi = async (
  id: string,
  locale: LocaleDef
): Promise<VideoCategoryDef> => {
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
        parent: {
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
  const res = await api.get(`/video-categories/${id}?${query}`)
  return res.data ?? null
}

export const createVideoCategoryApi = (data: CreateVideoCategoryReq) => {
  return api.post('/video-categories', {
    data,
  })
}

export const createVideoCategoryEnApi = (
  id: string,
  data: CreateVideoCategoryReq
) => {
  return api.put(`/video-categories/${id}?locale=en`, {
    data,
  })
}

export const updateVideoCategoryApi = (
  id: string,
  data: CreateVideoCategoryReq
) => {
  return api.put(`/video-categories/${id}`, {
    data,
  })
}

export const removeVideoCategoryApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/video-categories/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
