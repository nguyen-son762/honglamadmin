import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreateFaqCategoryScreen from '@/features/faq/screens/create-faq-category-screen'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
})

export const Route = createFileRoute('/_authenticated/faq/category/update/$id')(
  {
    component: RouteComponent,
    validateSearch: searchSchema,
  }
)

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreateFaqCategoryScreen
        locale={locale}
        faqCategoryId={id}
        mode='update'
      />
    </div>
  )
}
