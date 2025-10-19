import { createFileRoute } from '@tanstack/react-router'
import { searchSchema } from '@/constants/app.constant'
import CreateFaqGroupGroupScreen from '@/features/faq/screens/create-faq-group-screen'

export const Route = createFileRoute('/_authenticated/faq/group/update/$id')({
  component: RouteComponent,
  validateSearch: searchSchema,
})

function RouteComponent() {
  const { id } = Route.useParams()
  const { locale } = Route.useSearch()
  return (
    <div>
      <CreateFaqGroupGroupScreen
        locale={locale}
        faqGroupId={id}
        mode='update'
      />
    </div>
  )
}
