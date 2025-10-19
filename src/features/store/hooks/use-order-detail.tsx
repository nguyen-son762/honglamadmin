import { useQuery } from '@tanstack/react-query'
import { LocaleDef } from '@/types/app.type'
import { getStoreDetailApi } from '../apis/stores.api'

export const useOrderDetail = (
  documentId?: string,
  locale: LocaleDef = 'vi'
) => {
  const query = useQuery({
    queryKey: ['useOrderDetail', documentId, locale],
    queryFn: () => {
      if (documentId) return getStoreDetailApi(documentId, locale)
    },
    enabled: Boolean(documentId),
    gcTime: 0,
    throwOnError: false,
  })
  return query
}
