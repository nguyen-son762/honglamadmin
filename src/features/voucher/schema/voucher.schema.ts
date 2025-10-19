import { z } from 'zod'

export const createVoucherSchema = z.object({
  code: z
    .string()
    .min(1, 'Mã code là bắt buộc')
    .max(50, 'Mã code không được quá 50 ký tự'),
  title: z
    .string()
    .min(1, 'Tiêu đề là bắt buộc')
    .max(100, 'Tiêu đề không được quá 100 ký tự'),
  description: z
    .string()
    .min(1, 'Mô tả là bắt buộc')
    .max(500, 'Mô tả không được quá 500 ký tự'),
  discount_type: z.enum(['PERCENT', 'AMOUNT'], {
    required_error: 'Loại giảm giá là bắt buộc',
  }),
  discount_value: z
    .number()
    .min(0, 'Giá trị giảm giá phải lớn hơn hoặc bằng 0'),
  max_discount_amount: z
    .number()
    .min(0, 'Số tiền giảm tối đa phải lớn hơn hoặc bằng 0'),
  start_date: z.string().optional(),
  end_date: z.string().optional(),
  is_active: z.boolean(),
  usage_limit: z.number(),
  used_count: z.number(),
  per_user_limit: z.number(),
  min_order_value: z.number(),
})

export type CreateVoucherFormData = z.infer<typeof createVoucherSchema>
