import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateGalleryCategoryCategoryScreen from '@/features/gallery/screens/create-gallery-category-screen'

export const Route = createFileRoute(
  '/_authenticated/gallery/category/update/$id'
)({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreateGalleryCategoryCategoryScreen
        locale={locale}
        galleryCategoryId={id}
        mode='update'
      />
    </div>
  )
}
