import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  GetProductTasteParams,
  ProductTasteDef,
} from '../types/product-taste.type'

export const getProductTasteApi = (
  params: GetProductTasteParams
): Promise<PaginationResponseDef<ProductTasteDef>> => {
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

  return api.get(`/product-tastes?${query}`)
}
