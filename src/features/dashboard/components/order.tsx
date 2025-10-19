import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const DashboardOrder = () => {
  return (
    <Card className='col-span-1 lg:col-span-4'>
      <CardHeader>
        <CardTitle>Đơn hàng chờ xử lý</CardTitle>
      </CardHeader>
      <CardContent className='pl-2'></CardContent>
    </Card>
  )
}

export default DashboardOrder
