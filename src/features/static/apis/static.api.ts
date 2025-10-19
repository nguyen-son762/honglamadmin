import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreateStaticReq,
  GetStaticParams,
  StaticDef,
} from '@/features/static/types/static.type'
import { LocaleDef } from '../../../types/app.type'

export const getStaticApi = (
  params: GetStaticParams
): Promise<PaginationResponseDef<StaticDef>> => {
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

  return api.get(`/static-pages?${query}`)
}

export const getStaticDetailApi = async (
  documentId: string,
  locale: LocaleDef
): Promise<StaticDef> => {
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

  const res = await api.get(`/static-pages/${documentId}?${query}`)
  return res?.data
}

export const createStaticApi = (data: CreateStaticReq) => {
  return api.post('/static-pages', {
    data,
  })
}

export const updateStaticApi = (id: string, data: CreateStaticReq) => {
  return api.put(`/static-pages/${id}`, {
    data,
  })
}

export const createEnStaticApi = (id: string, data: CreateStaticReq) => {
  return api.put(`/static-pages/${id}?locale=en`, {
    data,
  })
}

export const removeStaticApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/static-pages/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
