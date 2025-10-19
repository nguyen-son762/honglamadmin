import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreateFaqScreen from '@/features/faq/screens/create-faq-screen'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
})

export const Route = createFileRoute('/_authenticated/faq/update/$id')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return <CreateFaqScreen locale={locale} faqId={id} mode='update' />
}
