import { useQuery } from '@tanstack/react-query'
import { getProductMaterialApi } from '../apis/product-material.api'
import { GetProductMaterialParams } from '../types/product-material.type'

export const useProductMaterial = (params: GetProductMaterialParams) => {
  const query = useQuery({
    queryKey: ['useProductMaterial', params],
    queryFn: () => getProductMaterialApi(params),
  })
  return query
}
