export type UserDef = {
  id: number
  documentId: string
  username: string
  email: string
  confirmed: boolean
  blocked: boolean
  createdAt: string
  updatedAt: string
  publishedAt: string
  locale: string
  role: Role
}

export type SignInReq = {
  username: string
  password: string
}

export interface AuthState {
  jwt: string
  user: UserDef
}

export interface Role {
  id: number
  documentId: string
  name: string
  description: string
  type: string
  createdAt: string
  updatedAt: string
  publishedAt: string
  locale: string
}
