import { createFileRoute } from '@tanstack/react-router'
import Users from '@/features/users'
import UsersProvider from '@/features/users/context/users-context'

export const Route = createFileRoute('/_authenticated/users/')({
  component: () => (
    <UsersProvider>
      <Users />
    </UsersProvider>
  ),
})
