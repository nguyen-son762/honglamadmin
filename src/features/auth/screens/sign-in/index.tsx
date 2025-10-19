import { useNavigate } from '@tanstack/react-router'
import { useAuthStore } from '@/stores/authStore'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import AuthLayout from '@/features/auth/screens/sign-in/layouts/auth-layout'
import { UserAuthForm } from './components/user-auth-form'

export default function SignIn() {
  const { auth } = useAuthStore()
  const navigate = useNavigate()
  if (auth?.jwt) {
    navigate({
      to: '/',
    })
    return null
  }
  return (
    <AuthLayout>
      <Card className='gap-4'>
        <CardHeader>
          <CardTitle className='text-lg tracking-tight'>Đăng nhập</CardTitle>
          <CardDescription>
            Nhập tài khoản và mật khẩu của bạn bên dưới để đăng nhập vào tài
            khoản của bạn
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UserAuthForm />
        </CardContent>
      </Card>
    </AuthLayout>
  )
}
