import { createFileRoute } from '@tanstack/react-router'
import PostGroupScreen from '@/features/post/screens/post-group-screen'

export const Route = createFileRoute('/_authenticated/post/group/')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <PostGroupScreen />
    </div>
  )
}
