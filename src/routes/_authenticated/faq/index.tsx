import { createFileRoute } from '@tanstack/react-router'
import FaqScreen from '@/features/faq/screens/faq-screen'

export const Route = createFileRoute('/_authenticated/faq/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <FaqScreen />
}
