import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import { ProductPurposeDef } from '../types/product-purpose.type'
import { GetProductPurposeParams } from '../types/product-purpose.type'

export const getProductPurposeApi = (
  params: GetProductPurposeParams
): Promise<PaginationResponseDef<ProductPurposeDef>> => {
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

  return api.get(`/product-purposes?${query}`)
}
