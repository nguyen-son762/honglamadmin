import { useQuery } from '@tanstack/react-query'
import { getProductPurposeApi } from '../apis/product-purpose.api'
import { GetProductPurposeParams } from '../types/product-purpose.type'

export const useProductPurpose = (params: GetProductPurposeParams) => {
  const query = useQuery({
    queryKey: ['useProductPurpose', params],
    queryFn: () => getProductPurposeApi(params),
  })
  return query
}
