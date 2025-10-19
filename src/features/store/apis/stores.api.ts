import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import { CreateStoreReq, GetStoresParams, StoreDef } from '../types/stores.type'

export const getStoresApi = (
  params: GetStoresParams
): Promise<PaginationResponseDef<StoreDef>> => {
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

  return api.get(`/stores?${query}`)
}

export const getStoreDetailApi = async (
  documentId: string,
  locale: LocaleDef
): Promise<StoreDef> => {
  const query = qs.stringify(
    {
      populate: {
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

  const res = await api.get(`/stores/${documentId}?${query}`)
  return res?.data
}

export const removeStoreApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(`/stores/${documentId}${locale ? `?locale=${locale}` : ''}`)
}

export const createStoreApi = (data: CreateStoreReq) => {
  return api.post('/stores', {
    data,
  })
}

export const updateStoreApi = (id: string, data: CreateStoreReq) => {
  return api.put(`/stores/${id}`, {
    data,
  })
}

export const createEnStoreApi = (id: string, data: CreateStoreReq) => {
  return api.put(`/stores/${id}?locale=en`, {
    data,
  })
}
