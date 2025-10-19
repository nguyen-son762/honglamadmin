import { z } from 'zod'
import get from 'lodash.get'
import { MESSAGES } from '@/constants/app.constant'

export const productGroupSchema = z.object({
  name: z.string().min(1, {
    message: MESSAGES.REQUIRE,
  }),
  thumbnail: z.any().refine((file) => {
    return !!get(file, 'id')
  }, MESSAGES.REQUIRE),
  description: z.string(),
  content: z.string(),
  maxOfPost: z.string().optional(),
  isPublic: z.boolean(),
  orderNumber: z.string(),
  slug: z.string().min(1, {
    message: MESSAGES.REQUIRE,
  }),
  totalView: z.string().optional(),
  publicTime: z.string(),
  seo: z.object({
    title: z.string(),
    description: z.string(),
    keyword: z.string(),
    thumbnail: z.any(),
  }),
})

export const PRODUCT_GROUP_DEFAULT_VALUE: z.infer<typeof productGroupSchema> = {
  name: '',
  description: '',
  isPublic: true,
  orderNumber: '1',
  slug: '',
  totalView: '1',
  publicTime: new Date().toISOString(),
  maxOfPost: '',
  seo: {
    title: '',
    description: '',
    keyword: '',
    thumbnail: null,
  },
  content: '',
}
