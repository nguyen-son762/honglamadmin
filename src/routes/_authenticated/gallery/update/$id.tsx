import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateGalleryScreen from '@/features/gallery/screens/create-gallery-screen'

export const Route = createFileRoute('/_authenticated/gallery/update/$id')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return <CreateGalleryScreen locale={locale} galleryId={id} mode='update' />
}
