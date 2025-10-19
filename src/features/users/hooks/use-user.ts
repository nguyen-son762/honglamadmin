import { useQuery } from '@tanstack/react-query'
import { getUserApi } from '@/features/users/apis/user.api'
import { GetUserParams } from '@/features/users/types/user.type'

export const useUser = (params: GetUserParams) => {
  const query = useQuery({
    queryKey: ['useUser', params],
    queryFn: () => getUserApi(params),
  })
  return query
}
