import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreateProduct from '@/features/product/screens/create-product'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
  id: z.string().optional(),
})

export const Route = createFileRoute('/_authenticated/product/create/')({
  component: RouteComponent,
  validateSearch: searchSchema,

  // Chặn nhanh ở đây
  // beforeLoad: () => {
  //    throw redirect({ to: '/product' })
  // },
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()

  return <CreateProduct locale={locale} productId={id} mode='create' />
}
