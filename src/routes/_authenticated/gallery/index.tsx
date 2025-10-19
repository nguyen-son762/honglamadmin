import { createFileRoute } from '@tanstack/react-router'
import GalleryScreen from '@/features/gallery/screens/gallery-screen'

export const Route = createFileRoute('/_authenticated/gallery/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <GalleryScreen />
}
