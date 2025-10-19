import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import {
  GetProductMaterialParams,
  ProductMaterialDef,
} from '../types/product-material.type'

export const getProductMaterialApi = (
  params: GetProductMaterialParams
): Promise<PaginationResponseDef<ProductMaterialDef>> => {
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

  return api.get(`/product-materials?${query}`)
}
