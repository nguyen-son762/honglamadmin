import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateVideoCategoryCategoryScreen from '@/features/video/screens/create-video-category-screen'

export const Route = createFileRoute(
  '/_authenticated/video/category/update/$id'
)({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreateVideoCategoryCategoryScreen
        locale={locale}
        videoCategoryId={id}
        mode='update'
      />
    </div>
  )
}
