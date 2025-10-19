import { createFileRoute } from '@tanstack/react-router'
import CategoryScreen from '@/features/category/screens/category-screen'

export const Route = createFileRoute('/_authenticated/category/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <CategoryScreen />
}
