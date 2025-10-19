import { createFileRoute } from '@tanstack/react-router'
import PostCategoryDetailScreen from '@/features/post/screens/post-category-detail-screen'

export const Route = createFileRoute('/_authenticated/product/category/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const id = Route.useParams().id
  return <PostCategoryDetailScreen id={id} />
}
