import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(data: number | string) {
  if (!data) return '-'
  return parseInt(data?.toString()).toLocaleString('vi-VN', {
    style: 'currency',
    currency: 'VND',
  })
}
