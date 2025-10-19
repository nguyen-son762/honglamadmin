import axios from 'axios'
import { useQuery } from '@tanstack/react-query'
import { IThongTinSanPham } from '../schema/thong-tin-san-pham.schema'

export const getThongTinSanPhamApi = async (query: string) => {
  try {
    const res = await axios.get(
      `https://api.honglam.online/api/thong-tin-san-phams?${query}`,
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    )
    return res.data.data
  } catch (error) {
    return []
  }
}

export const useThongTinSanPham = (qsString: string) => {
  const query = useQuery<IThongTinSanPham[]>({
    queryKey: ['useThongTinSanPham', qsString],
    queryFn: () => getThongTinSanPhamApi(qsString),
  })
  return query
}
