import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreatePostCategoryCategoryScreen from '@/features/post/screens/create-post-category-screen'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
})
export const Route = createFileRoute(
  '/_authenticated/post/category/update/$id'
)({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreatePostCategoryCategoryScreen
        locale={locale}
        postCategoryId={id}
        mode='update'
      />
    </div>
  )
}
