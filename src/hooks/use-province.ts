import { useQuery } from '@tanstack/react-query'
import { getCityApi, getDistrictApi } from '@/api/region'

export const useProvince = () => {
  const query = useQuery({
    queryKey: ['useProvince'],
    queryFn: () => getCityApi(),
  })
  return query
}

export const useDistrict = ({
  cityId = undefined,
}: {
  cityId?: string | number
}) => {
  const query = useQuery({
    queryKey: ['useDistrict', cityId],
    queryFn: () => {
      if (cityId) return getDistrictApi(cityId.toString())
    },
    enabled: Boolean(cityId),
  })
  return query
}
