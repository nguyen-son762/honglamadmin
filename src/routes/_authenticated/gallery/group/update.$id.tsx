import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateGalleryGroupGroupScreen from '@/features/gallery/screens/create-gallery-group-screen'

export const Route = createFileRoute(
  '/_authenticated/gallery/group/update/$id'
)({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreateGalleryGroupGroupScreen
        locale={locale}
        galleryGroupId={id}
        mode='update'
      />
    </div>
  )
}
