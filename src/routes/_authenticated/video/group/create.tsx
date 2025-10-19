import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateVideoGroupGroupScreen from '@/features/video/screens/create-video-group-screen'

export const Route = createFileRoute('/_authenticated/video/group/create')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()
  return (
    <CreateVideoGroupGroupScreen
      locale={locale}
      videoGroupId={id}
      mode='create'
    />
  )
}
