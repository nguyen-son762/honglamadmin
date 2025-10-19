import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateStaticScreen from '@/features/static/screens/create-static-screen'

export const Route = createFileRoute('/_authenticated/static/create')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  // Access search params if needed
  const { locale, id } = Route.useSearch()

  return <CreateStaticScreen locale={locale} staticId={id} mode='create' />
}
