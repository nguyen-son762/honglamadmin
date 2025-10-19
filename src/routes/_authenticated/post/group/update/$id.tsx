import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreatePostGroupGroupScreen from '@/features/post/screens/create-post-group-screen'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
})

export const Route = createFileRoute('/_authenticated/post/group/update/$id')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreatePostGroupGroupScreen
        locale={locale}
        postGroupId={id}
        mode='update'
      />
    </div>
  )
}
