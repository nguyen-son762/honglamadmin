import { useNavigate } from '@tanstack/react-router'
import { Route } from '@/routes/__root'
import { PAGE_DEFAULT, PER_PAGE_DEFAULT } from '@/constants/app.constant'

const usePagination = () => {
  const navigate = useNavigate()
  const search = Route.useSearch()
  const updatePagination = ({
    page = PAGE_DEFAULT,
    pageSize = PER_PAGE_DEFAULT,
  }: {
    page?: number
    pageSize?: number
  }) => {
    navigate({
      to: '.',
      search: (prev: any) => ({
        ...prev,
        page,
        pageSize,
      }),
    })
  }

  const reset = () => {
    navigate({
      to: '.',
      search: (prev: any) => ({
        ...prev,
        page: undefined,
        pageSize: undefined,
      }),
    })
  }

  return {
    pagination: {
      page: Number(search.page || PAGE_DEFAULT),
      pageSize: Number(search.pageSize || PER_PAGE_DEFAULT),
    },
    updatePagination,
    reset,
  }
}

export default usePagination
