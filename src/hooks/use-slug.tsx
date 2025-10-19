import { useMutation } from '@tanstack/react-query'
import { checkSlugApi } from '@/api/slug.api'

export const useCheckSlug = () => {
  const mutation = useMutation({
    mutationFn: checkSlugApi,
  })
  return mutation
}
