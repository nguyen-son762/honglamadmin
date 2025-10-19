import { createFileRoute } from '@tanstack/react-router'
import FaqCategoryScreen from '@/features/faq/screens/faq-category-screen'

export const Route = createFileRoute('/_authenticated/faq/category/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <FaqCategoryScreen />
}
