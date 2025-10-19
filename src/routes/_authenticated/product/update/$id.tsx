import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreateProduct from '@/features/product/screens/create-product'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
})

export const Route = createFileRoute('/_authenticated/product/update/$id')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return <CreateProduct locale={locale} productId={id} mode='update' />
}
