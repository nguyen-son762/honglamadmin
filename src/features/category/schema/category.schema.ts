import { z } from 'zod'
import get from 'lodash.get'

export const categorySchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  thumbnail: z.any().refine((file) => {
    return !!get(file, 'id')
  }, 'Thumbnail is required'),
})

export type CategoryFormValues = z.infer<typeof categorySchema>
