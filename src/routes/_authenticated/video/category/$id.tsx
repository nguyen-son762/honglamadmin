import { createFileRoute } from '@tanstack/react-router'
import VideoCategoryDetailScreen from '@/features/video/screens/video-category-detail-screen'

export const Route = createFileRoute('/_authenticated/video/category/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const id = Route.useParams().id
  return <VideoCategoryDetailScreen id={id} />
}
