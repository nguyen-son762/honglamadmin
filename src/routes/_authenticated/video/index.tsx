import { createFileRoute } from '@tanstack/react-router'
import VideoScreen from '@/features/video/screens/video-screen'

export const Route = createFileRoute('/_authenticated/video/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <VideoScreen />
}
