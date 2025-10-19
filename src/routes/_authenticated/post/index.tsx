import { createFileRoute } from '@tanstack/react-router'
import PostScreen from '@/features/post/screens/post-screen'

export const Route = createFileRoute('/_authenticated/post/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <PostScreen />
}
