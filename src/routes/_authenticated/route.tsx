import { createFileRoute, redirect } from '@tanstack/react-router'
import get from 'lodash.get'
import { AuthenticatedLayout } from '@/components/layout/authenticated-layout'

// Simple helper to check token (you can customize this)
const checkAuth = () => {
  const authStore = JSON.parse(localStorage.getItem('auth-storage') || '{}')
  return Boolean(get(authStore, 'state.auth'))
}

export const Route = createFileRoute('/_authenticated')({
  component: AuthenticatedLayout,

  beforeLoad: () => {
    const isAuthenticated = checkAuth()

    if (!isAuthenticated) {
      // Redirect to login if not authenticated
      throw redirect({
        to: '/sign-in',
      })
    }
  },
})
