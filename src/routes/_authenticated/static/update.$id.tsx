import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateStaticScreen from '@/features/static/screens/create-static-screen'

export const Route = createFileRoute('/_authenticated/static/update/$id')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreateStaticScreen locale={locale} staticId={id} mode='update' />
    </div>
  )
}
