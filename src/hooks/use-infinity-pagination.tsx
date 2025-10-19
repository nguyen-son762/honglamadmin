import { useState } from 'react'
import { PAGE_DEFAULT, PER_PAGE_DEFAULT } from '@/constants/app.constant'

const useInfinityPagination = () => {
  const [pagination, setPagination] = useState({
    page: PAGE_DEFAULT,
    pageSize: PER_PAGE_DEFAULT,
  })
  const increase = () => {
    setPagination({
      page: pagination.page + 1,
      pageSize: pagination.pageSize,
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
    setPagination,
    increase,
    reset,
  }
}

export default useInfinityPagination
