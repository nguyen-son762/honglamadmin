import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateGalleryCategoryCategoryScreen from '@/features/gallery/screens/create-gallery-category-screen'

export const Route = createFileRoute('/_authenticated/gallery/category/create')(
  {
    component: RouteComponent,
    validateSearch: searchSchema,
  }
)

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()

  return (
    <CreateGalleryCategoryCategoryScreen
      locale={locale}
      galleryCategoryId={id}
      mode='create'
    />
  )
}
