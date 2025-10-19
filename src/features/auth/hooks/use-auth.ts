import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { toast } from 'sonner'
import { useAuthStore } from '@/stores/authStore'
import { loginApi } from '../apis/auth.api'
import { SignInReq } from '../types/auth.type'

export const useLogin = () => {
  const { setAuth } = useAuthStore()
  const navigate = useNavigate()
  return useMutation({
    mutationFn: (data: SignInReq) => loginApi(data),
    onSuccess: (data) => {
      setAuth(data)
      toast.success('Đăng nhập thành công')
      navigate({
        to: '/',
      })
    },
    onError: (error) => {
      console.log('🚀 ~ useLogin ~ error:', error)
      toast.error('Đăng nhập thất bại')
    },
  })
}
