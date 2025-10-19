import api from '@/api/api'
import { AuthState, SignInReq } from '@/features/auth/types/auth.type'

export const loginApi = (data: SignInReq): Promise<AuthState> => {
  return api.post('/login-admin', data)
}
