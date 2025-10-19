import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreateProductCategory from '@/features/product/screens/create-product-category'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
  id: z.string().optional(),
})

export const Route = createFileRoute(
  '/_authenticated/product/category/create/'
)({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()

  return (
    <CreateProductCategory
      locale={locale}
      productCategoryId={id}
      mode='create'
    />
  )
}
