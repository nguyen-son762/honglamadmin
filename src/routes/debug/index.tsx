import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/debug/')({
  component: RouteComponent,
})

type City = 'Thành phố Hà Nội' | 'Thành phố Hồ Chí Minh' | 'Khác'
type Area = 'Nội thành' | 'Ngoại thành'

interface ShippingInput {
  city: string
  district: string // chỉ cần nếu city là HN hoặc HCM
  orderValue: number // đơn vị: đồng
  weight?: number // chỉ cần nếu city là "Khác"
}

function getTypeCity(city: string): City {
  if (city === 'Thành phố Hà Nội') return 'Thành phố Hà Nội'
  if (city === 'Thành phố Hồ Chí Minh') return 'Thành phố Hồ Chí Minh'
  return 'Khác'
}

const noithanh = [
  'Quận Hoàn Kiếm',
  'Quận Ba Đình',
  'Quận Tây Hồ',
  'Quận Hai Bà Trưng',
  'Quận Cầu Giấy',
  'Quận Thanh Xuân',
  'Quận Long Biên',
  'Quận Hà Đông',
  'Quận Bắc Từ Liêm',
  'Quận Nam Từ Liêm',
  'Quận Hoàng Mai',
  'Quận 1',
  'Quận 3',
  'Quận 4',
  'Quận 5',
  'Quận 6',
  'Quận 7',
  'Quận 8',
  'Quận 10',
  'Quận 11',
  'Quận Gò Vấp',
  'Quận Tân Phú',
  'Quận Phú Nhuận',
  'Quận Tân Bình',
  'Quận 12',
  'Quận Bình Tân',
  'Thành phố Thủ Đức',
]

function getTypeDistrict(district: string): Area {
  if (noithanh.includes(district)) return 'Nội thành'
  return 'Ngoại thành'
}

function calculateShippingFee(input: ShippingInput): number | string {
  const { city, district, orderValue, weight = 0 } = input
  const typeCity = getTypeCity(city)
  const area = getTypeDistrict(district)
  // --- 1. Thành phố Hà Nội & TP.HCM ---
  if (typeCity === 'Thành phố Hà Nội' || typeCity === 'Thành phố Hồ Chí Minh') {
    if (orderValue >= 600000) return 0 // freeship
    if (!area) throw new Error('Cần chỉ rõ nội thành hoặc ngoại thành')
    return area === 'Nội thành' ? 25000 : 30000
  }

  // --- 2. Các tỉnh thành khác ---
  if (typeCity === 'Khác') {
    let fee = 0

    if (orderValue > 1200000) {
      // Hóa đơn > 1.2M
      if (weight <= 5) fee = 0
      else if (weight <= 7) fee = 15000
      else if (weight <= 10) fee = 30000
      else return 'Liên hệ CSKH'
    } else if (orderValue > 600000) {
      // Hóa đơn 600K - 1.2M
      if (weight <= 1) fee = 10000
      else if (weight <= 3) fee = 15000
      else if (weight <= 5) fee = 25000
      else if (weight <= 7) fee = 50000
      else if (weight <= 10) fee = 65000
      else return 'Liên hệ CSKH'
    } else {
      // Hóa đơn < 600K
      if (weight <= 1) fee = 35000
      else if (weight <= 3) fee = 40000
      else if (weight <= 5) fee = 50000
      else if (weight <= 7) fee = 75000
      else if (weight <= 10) fee = 90000
      else return 'Liên hệ CSKH'
    }

    return fee
  }

  throw new Error('Thành phố không hợp lệ')
}

function RouteComponent() {
  console.log(
    calculateShippingFee({
      city: 'Thành Phố Hồ Chí Minh',
      district: 'Quận 1',
      orderValue: 500000,
      weight: 5,
    })
  )
  return <>debug</>
}
