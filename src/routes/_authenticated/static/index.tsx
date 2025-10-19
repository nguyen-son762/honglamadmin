import { createFileRoute } from '@tanstack/react-router'
import StaticScreen from '@/features/static/screens/static-screen'

export const Route = createFileRoute('/_authenticated/static/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <StaticScreen />
}
