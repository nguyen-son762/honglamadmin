import { createFileRoute } from '@tanstack/react-router'
import ProductGroup from '@/features/product/screens/product-group'

export const Route = createFileRoute('/_authenticated/product/group/')({
  component: ProductGroup,
})
