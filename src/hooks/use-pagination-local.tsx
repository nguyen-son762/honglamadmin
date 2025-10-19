import { useState } from 'react'
import { PAGE_DEFAULT, PER_PAGE_DEFAULT } from '@/constants/app.constant'

const usePaginationLocal = () => {
  const [pagination, setPagination] = useState({
    page: PAGE_DEFAULT,
    pageSize: PER_PAGE_DEFAULT,
  })
  const updatePagination = ({
    page = PAGE_DEFAULT,
    pageSize = PER_PAGE_DEFAULT,
  }: {
    page?: number
    pageSize?: number
  }) => {
    setPagination({
      page,
      pageSize,
    })
  }

  const reset = () => {
    setPagination({
      page: PAGE_DEFAULT,
      pageSize: PER_PAGE_DEFAULT,
    })
  }
  return {
    pagination,
    updatePagination,
    reset,
  }
}

export default usePaginationLocal
