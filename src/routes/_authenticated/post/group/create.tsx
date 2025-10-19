import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreatePostGroupScreen from '@/features/post/screens/create-post-group-screen'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
  id: z.string().optional(),
})

export const Route = createFileRoute('/_authenticated/post/group/create')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()
  return (
    <CreatePostGroupScreen locale={locale} postGroupId={id} mode='create' />
  )
}
