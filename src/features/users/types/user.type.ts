export interface GetUserParams {
  page: number
  pageSize: number
}

export type UserDef = {
  id: number
  documentId: string
  username: string
  email: string
  phoneNumber: string
  fullname?: string
  address?: string
  sex: 'male' | 'female' | 'unknow'
  birthday?: string
  avatar?: any
}

export type UserCreateData = {
  username: string
  email: string
  phoneNumber: string
  fullname?: string
  address?: string
  sex: 'male' | 'female' | 'unknow'
  password: string
}

export type DataEditUser = {
  fullname?: string
  address?: string
  sex: 'male' | 'female' | 'unknow'
}
