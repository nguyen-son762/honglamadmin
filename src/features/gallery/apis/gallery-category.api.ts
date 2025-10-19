import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreateGalleryCategoryReq,
  GalleryCategoryDef,
  GetGalleryCategoryParams,
} from '@/features/gallery/types/gallery-category.type'

export const getGalleryCategoryApi = (
  params: GetGalleryCategoryParams
): Promise<PaginationResponseDef<GalleryCategoryDef>> => {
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

  return api.get(`/gallary-categories?${query}`)
}

export const getGalleryCategoryByTreeApi = (
  params: GetGalleryCategoryParams
): Promise<PaginationResponseDef<GalleryCategoryDef>> => {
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

  return api.get(`/gallary-categories?${query}`)
}

export const getGalleryCategoryDetailApi = async (
  id: string,
  locale: LocaleDef
): Promise<GalleryCategoryDef> => {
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
  const res = await api.get(`/gallary-categories/${id}?${query}`)
  return res.data ?? null
}

export const createGalleryCategoryApi = (data: CreateGalleryCategoryReq) => {
  return api.post('/gallary-categories', {
    data,
  })
}

export const createGalleryCategoryEnApi = (
  id: string,
  data: CreateGalleryCategoryReq
) => {
  return api.put(`/gallary-categories/${id}?locale=en`, {
    data,
  })
}

export const updateGalleryCategoryApi = (
  id: string,
  data: CreateGalleryCategoryReq
) => {
  return api.put(`/gallary-categories/${id}`, {
    data,
  })
}

export const removeGalleryCategoryApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/gallary-categories/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
