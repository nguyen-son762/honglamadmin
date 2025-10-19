import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateVideoScreen from '@/features/video/screens/create-video-screen'

export const Route = createFileRoute('/_authenticated/video/update/$id')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return <CreateVideoScreen locale={locale} videoId={id} mode='update' />
}
