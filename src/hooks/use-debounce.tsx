import { useEffect, useState } from 'react'

/**
 * Hook debounce value — thường dùng cho search input
 * @param value - Giá trị cần debounce (thường là chuỗi input)
 * @param delay - Thời gian chờ trước khi cập nhật (ms)
 */
export function useDebounce<T>(value: T, delay = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay)

    // clear timeout khi value hoặc delay thay đổi
    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}
