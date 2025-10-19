import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreateFaqReq,
  FaqDef,
  GetFaqParams,
} from '@/features/faq/types/faq.type'
import { LocaleDef } from '../../../types/app.type'

export const getFaqApi = (
  params: GetFaqParams
): Promise<PaginationResponseDef<FaqDef>> => {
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

  return api.get(`/faqs?${query}`)
}

export const getFaqDetailApi = async (
  documentId: string,
  locale: LocaleDef
): Promise<FaqDef> => {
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

  const res = await api.get(`/faqs/${documentId}?${query}`)
  return res?.data
}

export const createFaqApi = (data: CreateFaqReq) => {
  return api.post('/faqs', {
    data,
  })
}

export const updateFaqApi = (id: string, data: CreateFaqReq) => {
  return api.put(`/faqs/${id}`, {
    data,
  })
}

export const createEnFaqApi = (id: string, data: CreateFaqReq) => {
  return api.put(`/faqs/${id}?locale=en`, {
    data,
  })
}

export const removeFaqApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(`/faqs/${documentId}${locale ? `?locale=${locale}` : ''}`)
}
