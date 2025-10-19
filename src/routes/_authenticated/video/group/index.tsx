import { createFileRoute } from '@tanstack/react-router'
import VideoGroupScreen from '@/features/video/screens/video-group-screen'

export const Route = createFileRoute('/_authenticated/video/group/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <VideoGroupScreen />
}
