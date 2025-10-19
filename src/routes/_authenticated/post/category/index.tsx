import { createFileRoute } from '@tanstack/react-router'
import PostCategoryScreen from '@/features/post/screens/post-category-screen'

export const Route = createFileRoute('/_authenticated/post/category/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <PostCategoryScreen />
}
