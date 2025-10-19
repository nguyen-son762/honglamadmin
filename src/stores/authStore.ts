import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import { loginApi } from '@/features/auth/apis/auth.api'
import { AuthState, SignInReq } from '@/features/auth/types/auth.type'

interface AuthStoreInterface {
  auth: AuthState | null
  isAuthenticated: boolean
  setAuth: (data: AuthState) => void
  login: (data: SignInReq) => Promise<void>
  logout: () => Promise<void>
  changeToken: () => void
  reset: () => void
}

export const useAuthStore = create<AuthStoreInterface>()(
  persist(
    (set) => ({
      auth: null as AuthState | null,
      isAuthenticated: false as boolean,
      setAuth: (data: AuthState) => {
        set(() => ({ auth: data }))
      },
      login: async (data) => {
        const result: AuthState = await loginApi(data)
        set(() => ({ auth: result, isAuthenticated: true }))
      },
      logout: async () => {
        set(() => ({ auth: null as null, isAuthenticated: false }))
      },
      changeToken: () => {
        set((state) => ({
          auth: !state.auth ? null : { ...state.auth, token: '123' },
          isAuthenticated: true,
        }))
      },
      reset: () => {
        set(() => ({ auth: null, isAuthenticated: false }))
      },
    }),
    {
      name: 'auth-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
    }
  )
)
