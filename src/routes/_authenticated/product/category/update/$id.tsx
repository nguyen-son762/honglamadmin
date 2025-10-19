import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreateProductCategory from '@/features/product/screens/create-product-category'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
})
export const Route = createFileRoute(
  '/_authenticated/product/category/update/$id'
)({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreateProductCategory
        locale={locale}
        productCategoryId={id}
        mode='update'
      />
    </div>
  )
}
