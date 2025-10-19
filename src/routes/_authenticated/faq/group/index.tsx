import { createFileRoute } from '@tanstack/react-router'
import FaqGroupScreen from '@/features/faq/screens/faq-group-screen'

export const Route = createFileRoute('/_authenticated/faq/group/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <FaqGroupScreen />
}
