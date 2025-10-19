import { parse, format } from 'date-fns'
import { vi } from 'date-fns/locale'
import { DatetimePattern } from '@/constants/date.constants'

type ICurrentPath = 'MM/dd/yyyy' | 'dd/MM/yyyy'

export const formatDateVi = (
  date?: Date | string,
  type = DatetimePattern.SLASH_PATTERN
) => {
  if (!date) {
    return ''
  }
  return format(date, type, { locale: vi })
}

export const formatDatePicker = (input: string, currentPath: ICurrentPath) => {
  const date = parse(input, currentPath, new Date())
  return format(date, "EEE MMM dd yyyy HH:mm:ss 'GMT+0700 (Indochina Time)'")
}
