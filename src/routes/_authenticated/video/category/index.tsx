import { createFileRoute } from '@tanstack/react-router'
import VideoCategoryScreen from '@/features/video/screens/video-category-screen'

export const Route = createFileRoute('/_authenticated/video/category/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <VideoCategoryScreen />
}
