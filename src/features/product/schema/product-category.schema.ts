import { z } from 'zod'
import get from 'lodash.get'
import { MESSAGES } from '@/constants/app.constant'

export const productCategorySchema = z.object({
  name: z.string().min(1, {
    message: MESSAGES.REQUIRE,
  }),
  thumbnail: z.any().refine((file) => {
    return !!get(file, 'id')
  }, MESSAGES.REQUIRE),

  description: z.string(),
  content: z.string(),
  slogan: z.string(),
  orderNumber: z.string(),
  slug: z.string().min(1, {
    message: MESSAGES.REQUIRE,
  }),
  isPublic: z.boolean(),
  totalView: z.string().optional(),
  publicTime: z.string(),
  parent: z.any(),
  seo: z
    .object({
      title: z.string(),
      description: z.string(),
      keyword: z.any(),
      thumbnail: z.any(),
    })
    .optional(),
})

export const PRODUCT_CATEGORY_DEFAULT_VALUE: z.infer<
  typeof productCategorySchema
> = {
  name: '',
  thumbnail: null,
  description: '',
  slogan: '',
  orderNumber: '1',
  slug: '',
  isPublic: true,
  totalView: '1',
  publicTime: new Date().toISOString(),
  seo: {
    title: '',
    description: '',
    keyword: '',
    thumbnail: null,
  },
  content: '',
  parent: null,
}
