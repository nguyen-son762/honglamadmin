import { z } from 'zod'

export enum RouteAppEnums {
  LOGIN = '/login',
  SIGN_UP = '/sign-up',
  UN_AUTHORIZATION = '/403',
}

export const MESSAGES = {
  ERROR: 'Đã có lỗi xảy ra',
  REQUIRE: 'Trường này không được để trống',
}

export const PER_PAGE_DEFAULT = 10

export const PAGE_DEFAULT = 1

export const searchSchema = z.object({
  locale: z.enum(['vi', 'en']).optional().default('vi'),
  id: z.string().optional(),
})
