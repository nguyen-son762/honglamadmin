import { PaginationResponseDef } from '@/types/app.type'
import qs from 'qs'
import api from '@/api/api'
import { User } from '@/features/users/helpers/schema'
import {
  DataEditUser,
  GetUserParams,
  UserCreateData,
} from '@/features/users/types/user.type'

export const getUserApi = (
  params: GetUserParams
): Promise<PaginationResponseDef<User>> => {
  const query = qs.stringify(
    {
      page: params.page,
      pageSize: params.pageSize,
    },
    { encodeValuesOnly: true }
  )

  return api.get(`/find-user?${query}`)
}

export const createUserApi = (data: UserCreateData): Promise<any> => {
  return api.post(`/users`, data)
}

export const lockUserApi = (id: string): Promise<any> => {
  return api.put(`/users/${id}`, {
    blocked: true,
  })
}

export const unLockUserApi = (id: string): Promise<any> => {
  return api.put(`/users/${id}`, {
    blocked: false,
  })
}

export const editUserApi = (id: string, data: DataEditUser): Promise<any> => {
  return api.put(`/users/${id}`, data)
}
