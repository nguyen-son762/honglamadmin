import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreatePostScreen from '@/features/post/screens/create-post-screen'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
})

export const Route = createFileRoute('/_authenticated/post/update/$id')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreatePostScreen locale={locale} postId={id} mode='update' />
    </div>
  )
}
