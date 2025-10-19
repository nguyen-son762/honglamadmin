import { z } from 'zod'
import get from 'lodash.get'
import { MESSAGES } from '@/constants/app.constant'

export const storeSchema = z.object({
  name: z.string().nonempty({ message: MESSAGES.REQUIRE }),
  phoneNumber: z.string().nonempty({ message: MESSAGES.REQUIRE }),
  timeOpen: z.string().optional(),
  timeClose: z.string().optional(),
  // city: z.string().nonempty({ message: MESSAGES.REQUIRE }),
  // ward: z.string().nonempty({ message: MESSAGES.REQUIRE }),
  address: z.string().optional(),
  map: z
    .object({
      lat: z.number(),
      lng: z.number(),
    })
    .optional(),
  thumbnail: z.any().refine((file) => !!get(file, 'id'), MESSAGES.REQUIRE),
  seo: z
    .object({
      title: z.string().optional(),
      description: z.string().optional(),
      keyword: z.any().optional(),
      thumbnail: z.any().optional(),
    })
    .optional(),
  publicTime: z.string().optional(),
  isPublic: z.boolean(),
})

export const STORE_DEFAULT_VALUE: z.infer<typeof storeSchema> = {
  name: '',
  phoneNumber: '',
  timeOpen: '',
  timeClose: '',
  // city: '',
  // ward: '',
  address: '',
  map: undefined,
  thumbnail: null,
  seo: {
    title: '',
    description: '',
    keyword: '',
    thumbnail: null,
  },
  publicTime: new Date().toISOString(),
  isPublic: true,
}
