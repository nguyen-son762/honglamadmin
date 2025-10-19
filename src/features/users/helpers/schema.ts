import { z } from 'zod'

const userSchema = z.object({
  id: z.number(),
  documentId: z.string(),
  username: z.string(),
  email: z.string(),
  phoneNumber: z.string(),
  fullname: z.string(),
  address: z.string(),
  sex: z.enum(['male', 'female']),
  birthday: z.string(),
  avatar: z.any(),
  createdAt: z.string(),
  updatedAt: z.string(),
  blocked: z.boolean(),
})
export type User = z.infer<typeof userSchema>

export const userListSchema = z.array(userSchema)
