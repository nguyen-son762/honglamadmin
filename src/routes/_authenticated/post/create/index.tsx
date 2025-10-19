import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreatePostScreen from '@/features/post/screens/create-post-screen'

export const Route = createFileRoute('/_authenticated/post/create/')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()

  return <CreatePostScreen locale={locale} postId={id} mode='create' />
}
