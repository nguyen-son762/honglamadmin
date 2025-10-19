import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateGalleryScreen from '@/features/gallery/screens/create-gallery-screen'

export const Route = createFileRoute('/_authenticated/gallery/create/')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()

  return <CreateGalleryScreen locale={locale} galleryId={id} mode='create' />
}
