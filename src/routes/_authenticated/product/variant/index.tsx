import { createFileRoute } from '@tanstack/react-router'
import ProductVariantPage from '@/features/product/screens/product-variant'

export const Route = createFileRoute('/_authenticated/product/variant/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <ProductVariantPage />
}
