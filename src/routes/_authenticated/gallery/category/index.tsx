import { createFileRoute } from '@tanstack/react-router'
import GalleryCategoryScreen from '@/features/gallery/screens/gallery-category-screen'

export const Route = createFileRoute('/_authenticated/gallery/category/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <GalleryCategoryScreen />
}
