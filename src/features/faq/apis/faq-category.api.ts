import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreateFaqCategoryReq,
  FaqCategoryDef,
  GetFaqCategoryParams,
} from '@/features/faq/types/faq-category.type'

export const getFaqCategoryApi = (
  params: GetFaqCategoryParams
): Promise<PaginationResponseDef<FaqCategoryDef>> => {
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

  return api.get(`/faq-categories?${query}`)
}

export const getFaqCategoryByTreeApi = (
  params: GetFaqCategoryParams
): Promise<PaginationResponseDef<FaqCategoryDef>> => {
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

  return api.get(`/faq-categories?${query}`)
}

export const getFaqCategoryDetailApi = async (
  id: string,
  locale: LocaleDef
): Promise<FaqCategoryDef> => {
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
  const res = await api.get(`/faq-categories/${id}?${query}`)
  return res.data ?? null
}

export const createFaqCategoryApi = (data: CreateFaqCategoryReq) => {
  return api.post('/faq-categories', {
    data,
  })
}

export const createFaqCategoryEnApi = (
  id: string,
  data: CreateFaqCategoryReq
) => {
  return api.put(`/faq-categories/${id}?locale=en`, {
    data,
  })
}

export const updateFaqCategoryApi = (
  id: string,
  data: CreateFaqCategoryReq
) => {
  return api.put(`/faq-categories/${id}`, {
    data,
  })
}

export const removeFaqCategoryApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/faq-categories/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
