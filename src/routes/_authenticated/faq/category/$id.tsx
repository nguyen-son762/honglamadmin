import { createFileRoute } from '@tanstack/react-router'
import FaqCategoryDetailScreen from '@/features/faq/screens/faq-category-detail-screen'

export const Route = createFileRoute('/_authenticated/faq/category/$id')({
  component: RouteComponent,
})

function RouteComponent() {
  const id = Route.useParams().id
  return <FaqCategoryDetailScreen id={id} />
}
