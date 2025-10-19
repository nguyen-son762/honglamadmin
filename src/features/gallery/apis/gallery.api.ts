import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreateGalleryReq,
  GalleryDef,
  GetGalleryParams,
} from '@/features/gallery/types/gallery.type'
import { LocaleDef } from '../../../types/app.type'

export const getGalleryApi = (
  params: GetGalleryParams
): Promise<PaginationResponseDef<GalleryDef>> => {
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

  return api.get(`/gallaries?${query}`)
}

export const getGalleryDetailApi = async (
  documentId: string,
  locale: LocaleDef
): Promise<GalleryDef> => {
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

  const res = await api.get(`/gallaries/${documentId}?${query}`)
  return res?.data
}

export const createGalleryApi = (data: CreateGalleryReq) => {
  return api.post('/gallaries', {
    data,
  })
}

export const updateGalleryApi = (id: string, data: CreateGalleryReq) => {
  return api.put(`/gallaries/${id}`, {
    data,
  })
}

export const createEnGalleryApi = (id: string, data: CreateGalleryReq) => {
  return api.put(`/gallaries/${id}?locale=en`, {
    data,
  })
}

export const removeGalleryApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/gallaries/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
