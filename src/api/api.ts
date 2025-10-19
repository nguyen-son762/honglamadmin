import axios, { AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { RefreshTokenResponse } from '@/types/app.type'
import get from 'lodash.get'
import { toast } from 'sonner'
import { useAuthStore } from '@/stores/authStore'
import { toCamel } from '@/utils/object'

const BASE_URL = import.meta.env.VITE_BASE_API_URl
// closure: to save the refreshTokenRequest
// let refreshTokenRequest: Promise<void> | null = null

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

const requestInterceptor = async (request: InternalAxiosRequestConfig<any>) => {
  const dataInLocal = localStorage.getItem('auth-storage') || '{}'
  if (get(JSON.parse(dataInLocal), 'state.auth.jwt', '')) {
    const token = get(JSON.parse(dataInLocal), 'state.auth.jwt', '')
    request.headers['Authorization'] = `Bearer ${token}`
  }
  return request
}

const responseInterceptor = (response: AxiosResponse) => {
  // if (response.config.url === '/me') {
  //   const auth = useAuthStore.getState().auth
  //   if (auth) {
  //     useAuthStore.getState().setAuth({
  //       user: toCamel(response.data),
  //       token: auth?.token || '',
  //       refreshToken: auth?.refreshToken || '',
  //       tokenExpires: auth?.tokenExpires || 0,
  //     })
  //   }
  // }
  return toCamel(response.data)
}

const errorInterceptor = async (error: any) => {
  // const prevRequest = error?.config
  // const auth = useAuthStore.getState().auth
  // if (error?.response?.status === 403) {
  //   window.location.href = RouteAppEnums.UN_AUTHORIZATION
  //   toast.error(
  //     'Bạn không có quyền thực hiện thao tác này. Vui lòng liên hệ với quản trị viên'
  //   )
  // }
  // if (
  //   error?.response?.status === 401 &&
  //   prevRequest?.url !== 'auth/refresh' &&
  //   !prevRequest?.sent &&
  //   auth
  // ) {
  //   try {
  //     prevRequest.sent = true
  //     refreshTokenRequest = refreshTokenRequest
  //       ? refreshTokenRequest
  //       : refreshToken()

  //     await refreshTokenRequest
  //     // reset token request for the next expiration
  //     refreshTokenRequest = null
  //     const dataInLocal = JSON.parse(localStorage.getItem('auth-storage') || '')
  //     if (get(dataInLocal, 'state.auth.refreshToken')) {
  //       const refreshToken = get(dataInLocal, 'state.auth.refreshToken')
  //       prevRequest.headers['Authorization'] = `Bearer ${refreshToken}`
  //     }
  //     return api(prevRequest)
  //   } catch {
  //     if (prevRequest?.url === 'auth/refresh') {
  //       toast.error('Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại')
  //     }
  //     return Promise.reject(error)
  //   }
  // }
  return Promise.reject(error)
}

export const refreshToken = async () => {
  try {
    const auth = useAuthStore.getState().auth
    if (!auth) {
      return
    }
    let refreshToken = ''
    const dataInLocal = JSON.parse(localStorage.getItem('auth-storage') || '')
    if (get(dataInLocal, 'state.auth.refreshToken')) {
      refreshToken = get(dataInLocal, 'state.auth.refreshToken')
    }
    const result: AxiosResponse<RefreshTokenResponse> = await axios.post(
      BASE_URL + 'auth/refresh',
      {
        email: auth.user.email,
      },
      {
        headers: {
          Authorization: 'Bearer ' + refreshToken,
        },
      }
    )
    useAuthStore.setState({
      auth: {
        ...useAuthStore.getState().auth,
        ...result.data,
      },
    })
    return Promise.resolve()
  } catch {
    toast.error('Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại')
    useAuthStore.getState().logout()
  }
  return Promise.reject()
}

api.interceptors.response.use(responseInterceptor, errorInterceptor)

api.interceptors.request.use(requestInterceptor, (error) => {
  return Promise.reject(error)
})

export default api
