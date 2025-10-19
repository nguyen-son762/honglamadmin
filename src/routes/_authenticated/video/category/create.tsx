import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateVideoCategoryCategoryScreen from '@/features/video/screens/create-video-category-screen'

export const Route = createFileRoute('/_authenticated/video/category/create')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()

  return (
    <CreateVideoCategoryCategoryScreen
      locale={locale}
      videoCategoryId={id}
      mode='create'
    />
  )
}
