import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateVideoScreen from '@/features/video/screens/create-video-screen'

// import CreatePostScreen from '@/features/post/screens/create-post-screen'

export const Route = createFileRoute('/_authenticated/video/create/')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()

  return <CreateVideoScreen locale={locale} videoId={id} mode='create' />
}
