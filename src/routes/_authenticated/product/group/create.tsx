import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreateProductGroup from '@/features/product/screens/create-product-group'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
  id: z.string().optional(),
})

export const Route = createFileRoute('/_authenticated/product/group/create')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()
  return (
    <CreateProductGroup locale={locale} productGroupId={id} mode='create' />
  )
}
