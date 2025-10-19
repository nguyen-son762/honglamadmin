import { z } from 'zod'
import { createFileRoute } from '@tanstack/react-router'
import PurchaseOrders from '@/features/purchase-orders/screens/purchase-orders'

const ordersSearchSchema = z.object({
  order_code: z.string().optional(),
  customer_name: z.string().optional(),
  customer_phone: z.string().optional(),
  customer_email: z.string().optional(),
  customer_address: z.string().optional(),
  createdAt: z.string().optional(),
  paymentMethod: z.string().optional(),
  orderStatus: z.string().optional(),
  page: z.number().optional(),
})

export const Route = createFileRoute('/_authenticated/orders/')({
  component: RouteComponent,
  validateSearch: ordersSearchSchema,
})

function RouteComponent() {
  return <PurchaseOrders />
}
