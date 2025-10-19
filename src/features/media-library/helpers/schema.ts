import { z } from 'zod'

export const createFolderSchema = z.object({
  name: z
    .string()
    .min(1, 'Tên thư mục không được để trống')
    .max(100, 'Tên thư mục không được quá 100 ký tự'),
  parent: z
    .object({
      id: z.number(),
      name: z.string(),
    })
    .nullable(),
})

export const CREATE_FOLDER_DEFAULT_VALUES = {
  name: '',
  parent: null,
}

export const uploadFileSchema = z.object({})

export const UPLOAD_FILE_DEFAULT_VALUES = {
  name: '',
}

export const updateFileSchema = z.object({
  name: z
    .string()
    .min(1, 'Tên tệp không được để trống')
    .max(100, 'Tên tệp không được quá 100 ký tự'),
})

export const UPDATE_FILE_DEFAULT_VALUES = {
  name: '',
}
