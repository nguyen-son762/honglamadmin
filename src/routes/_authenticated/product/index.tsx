import { z } from 'zod'
import { createFileRoute, stripSearchParams } from '@tanstack/react-router'
import { zodValidator } from '@tanstack/zod-adapter'
import { PAGE_DEFAULT, PER_PAGE_DEFAULT } from '@/constants/app.constant'
import ProductList from '@/features/product/screens/product-list'

const defaultValues = {
  page: PAGE_DEFAULT,
  pageSize: PER_PAGE_DEFAULT,
  category: undefined,
  search: undefined,
}

const searchSchema = z.object({
  page: z.number().optional().default(defaultValues.page),
  pageSize: z.number().optional().default(defaultValues.pageSize),
  category: z.string().optional(),
  search: z.string().optional(),
})

export const Route = createFileRoute('/_authenticated/product/')({
  component: ProductList,
  validateSearch: zodValidator(searchSchema),
  search: {
    // strip default values
    middlewares: [stripSearchParams(defaultValues)],
  },
})
