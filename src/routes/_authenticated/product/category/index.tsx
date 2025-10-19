import { createFileRoute } from '@tanstack/react-router'
import ProductCategory from '@/features/product/screens/product-category'

export const Route = createFileRoute('/_authenticated/product/category/')({
  component: ProductCategory,
})
