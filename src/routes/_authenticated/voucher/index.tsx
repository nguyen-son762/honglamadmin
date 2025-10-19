import { createFileRoute } from '@tanstack/react-router'
import VoucherPage from '@/features/voucher'

export const Route = createFileRoute('/_authenticated/voucher/')({
  component: VoucherPage,
})
