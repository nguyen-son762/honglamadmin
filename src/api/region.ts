import api from './api'

export const getCityApi = async (): Promise<
  {
    id: number
    documentId: string
    name: string
  }[]
> => {
  const res = await api.get(`/cities`)
  return res?.data
}

export const getDistrictApi = async (
  cityId: string
): Promise<
  {
    id: number
    documentId: string
    name: string
  }[]
> => {
  const res = await api.get(`/districts?cityId=${cityId}`)
  return res?.data
}
