import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreateStore from '@/features/store/screens/create-store'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
})

export const Route = createFileRoute('/_authenticated/store/update/$id')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return <CreateStore locale={locale} storeId={id} mode='update' />
}
