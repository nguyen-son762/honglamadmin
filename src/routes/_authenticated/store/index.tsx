import { createFileRoute } from '@tanstack/react-router'
import StoreManagement from '@/features/store/screens/store-management'

export const Route = createFileRoute('/_authenticated/store/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <StoreManagement />
}
