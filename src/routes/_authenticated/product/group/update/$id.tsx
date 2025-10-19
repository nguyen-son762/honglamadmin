import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreateProductGroup from '@/features/product/screens/create-product-group'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
})

export const Route = createFileRoute(
  '/_authenticated/product/group/update/$id'
)({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreateProductGroup locale={locale} productGroupId={id} mode='update' />
    </div>
  )
}
