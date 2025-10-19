import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  CreateProductGroupReq,
  GetProductGroupParams,
  ProductGroupDef,
} from '../types/product-group.type'

export const getProductGroupApi = (
  params: GetProductGroupParams
): Promise<PaginationResponseDef<ProductGroupDef>> => {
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

  return api.get(`/product-groups?${query}`)
}

export const getProductGroupDetailApi = async (
  id: string,
  locale: LocaleDef
): Promise<ProductGroupDef> => {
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
  const res = await api.get(`/product-groups/${id}?${query}`)
  return res.data ?? null
}

export const createProductGroupApi = (data: CreateProductGroupReq) => {
  return api.post('/product-groups', {
    data,
  })
}

export const createProductGroupEnApi = (
  id: string,
  data: CreateProductGroupReq
) => {
  return api.put(`/product-groups/${id}?locale=en`, {
    data,
  })
}

export const updateProductGroupApi = (
  id: string,
  data: CreateProductGroupReq
) => {
  return api.put(`/product-groups/${id}`, {
    data,
  })
}

export const removeProductGroupApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/product-groups/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
