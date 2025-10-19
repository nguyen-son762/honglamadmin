import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateGalleryGroupGroupScreen from '@/features/gallery/screens/create-gallery-group-screen'

export const Route = createFileRoute('/_authenticated/gallery/group/create')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()
  return (
    <CreateGalleryGroupGroupScreen
      locale={locale}
      galleryGroupId={id}
      mode='create'
    />
  )
}
