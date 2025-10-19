import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreateFaqGroupReq,
  FaqGroupDef,
  GetFaqGroupParams,
} from '@/features/faq/types/faq-group.type'

export const getFaqGroupApi = (
  params: GetFaqGroupParams
): Promise<PaginationResponseDef<FaqGroupDef>> => {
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

  return api.get(`/faq-groups?${query}`)
}

export const getFaqGroupDetailApi = async (
  id: string,
  locale: LocaleDef
): Promise<FaqGroupDef> => {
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
  const res = await api.get(`/faq-groups/${id}?${query}`)
  return res.data ?? null
}

export const createFaqGroupApi = (data: CreateFaqGroupReq) => {
  return api.post('/faq-groups', {
    data,
  })
}

export const createFaqGroupEnApi = (id: string, data: CreateFaqGroupReq) => {
  return api.put(`/faq-groups/${id}?locale=en`, {
    data,
  })
}

export const updateFaqGroupApi = (id: string, data: CreateFaqGroupReq) => {
  return api.put(`/faq-groups/${id}`, {
    data,
  })
}

export const removeFaqGroupApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/faq-groups/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
