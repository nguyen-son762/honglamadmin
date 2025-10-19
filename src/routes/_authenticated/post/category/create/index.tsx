import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreatePostCategoryScreen from '@/features/post/screens/create-post-category-screen'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
  id: z.string().optional(),
})

export const Route = createFileRoute('/_authenticated/post/category/create/')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()

  return (
    <CreatePostCategoryScreen
      locale={locale}
      postCategoryId={id}
      mode='create'
    />
  )
}
