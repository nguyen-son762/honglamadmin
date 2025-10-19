import { createFileRoute } from '@tanstack/react-router'
import CreateVoucher from '@/features/voucher/screens/create'

export const Route = createFileRoute('/_authenticated/voucher/create/')({
  component: CreateVoucher,
})
