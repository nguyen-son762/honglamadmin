import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateVideoGroupGroupScreen from '@/features/video/screens/create-video-group-screen'

export const Route = createFileRoute('/_authenticated/video/group/update/$id')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreateVideoGroupGroupScreen
        locale={locale}
        videoGroupId={id}
        mode='update'
      />
    </div>
  )
}
