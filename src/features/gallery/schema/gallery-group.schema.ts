import { z } from 'zod'
import get from 'lodash.get'
import { MESSAGES } from '@/constants/app.constant'

export const galleryGroupSchema = z.object({
  title: z.string().min(1, {
    message: MESSAGES.REQUIRE,
  }),
  thumbnail: z.any().refine((file) => {
    return !!get(file, 'id')
  }, MESSAGES.REQUIRE),
  description: z.string().min(1, {
    message: MESSAGES.REQUIRE,
  }),
  content: z.string().min(1, {
    message: MESSAGES.REQUIRE,
  }),
  isPublic: z.boolean(),
  orderNumber: z.string(),
  slug: z.string().min(1, {
    message: MESSAGES.REQUIRE,
  }),
  totalView: z.string().optional(),
  publicTime: z.string(),
  categories: z.any(),
  seo: z
    .object({
      title: z.string().optional(),
      description: z.string().optional(),
      keyword: z.any(),
      thumbnail: z.any(),
    })
    .optional(),
})

export const GALLERY_GROUP_DEFAULT_VALUE: z.infer<typeof galleryGroupSchema> = {
  title: '',
  description: '',
  isPublic: true,
  orderNumber: '1',
  slug: '',
  totalView: '1',
  publicTime: new Date().toISOString(),
  seo: {
    title: '',
    description: '',
    keyword: '',
    thumbnail: null,
  },
  content: '',
}
