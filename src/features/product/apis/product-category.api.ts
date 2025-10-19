import { LocaleDef, PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import { GetProductCategoryParams } from '@/features/product/types/product-category.type'
import {
  CreateProductCategoryReq,
  ProductCategoryDef,
} from '../types/product-category.type'

export const getProductCategoryApi = (
  params: GetProductCategoryParams
): Promise<PaginationResponseDef<ProductCategoryDef>> => {
  const filters: any = {}
  if (!params.isGetAll) {
    filters.children = {
      $null: true,
    }
  }
  const query = qs.stringify(
    {
      sort: {
        createdAt: 'desc',
      },
      populate: {
        localizations: {
          populate: '*',
        },
        filters: {
          isPublic: {
            $eq: true,
          },
        },

        children: {
          populate: '*',
        },
        parent: {
          populate: '*',
        },
      },
      filters,
      pagination: {
        page: params.page,
        pageSize: params.pageSize,
      },
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/product-categories?${query}`)
}

export const getProductCategoryByTreeApi = (
  params: GetProductCategoryParams
): Promise<PaginationResponseDef<ProductCategoryDef>> => {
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

  return api.get(`/product-categories?${query}`)
}

export const getProductCategoryDetailApi = async (
  id: string,
  locale: LocaleDef
): Promise<ProductCategoryDef> => {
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
  const res = await api.get(`/product-categories/${id}?${query}`)
  return res.data ?? null
}

export const createProductCategoryApi = (data: CreateProductCategoryReq) => {
  return api.post('/product-categories', {
    data,
  })
}

export const createProductCategoryEnApi = (
  id: string,
  data: CreateProductCategoryReq
) => {
  return api.put(`/product-categories/${id}?locale=en`, {
    data,
  })
}

export const updateProductCategoryApi = (
  id: string,
  data: CreateProductCategoryReq
) => {
  return api.put(`/product-categories/${id}`, {
    data,
  })
}

export const removeProductCategoryApi = ({
  documentId,
  locale,
}: {
  documentId: string
  locale?: LocaleDef
}) => {
  return api.delete(
    `/product-categories/${documentId}${locale ? `?locale=${locale}` : ''}`
  )
}
