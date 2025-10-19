import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateFaqGroupGroupScreen from '@/features/faq/screens/create-faq-group-screen'

export const Route = createFileRoute('/_authenticated/faq/group/create')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()
  return (
    <CreateFaqGroupGroupScreen locale={locale} faqGroupId={id} mode='create' />
  )
}
