import { createFileRoute } from '@tanstack/react-router'
import GalleryGroupScreen from '@/features/gallery/screens/gallery-group-screen'

export const Route = createFileRoute('/_authenticated/gallery/group/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <GalleryGroupScreen />
}
