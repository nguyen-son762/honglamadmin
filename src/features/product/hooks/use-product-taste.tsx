import { useQuery } from '@tanstack/react-query'
import { getProductTasteApi } from '../apis/product-taste.api'
import { GetProductTasteParams } from '../types/product-taste.type'

export const useProductTaste = (params: GetProductTasteParams) => {
  const query = useQuery({
    queryKey: ['useProductTaste', params],
    queryFn: () => getProductTasteApi(params),
  })
  return query
}
