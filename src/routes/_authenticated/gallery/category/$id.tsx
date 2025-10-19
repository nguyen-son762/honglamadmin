import { createFileRoute } from '@tanstack/react-router'
import GalleryCategoryDetailScreen from '@/features/gallery/screens/gallery-gallery-detail-screen'

export const Route = createFileRoute('/_authenticated/gallery/category/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const id = Route.useParams().id
  return <GalleryCategoryDetailScreen id={id} />
}
