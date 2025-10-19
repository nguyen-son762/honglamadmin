import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import CreateFaqScreen from '@/features/faq/screens/create-faq-screen'

const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
  id: z.string().optional(),
})

export const Route = createFileRoute('/_authenticated/faq/create/')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()

  return <CreateFaqScreen locale={locale} faqId={id} mode='create' />
}
