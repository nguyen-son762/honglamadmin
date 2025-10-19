import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const CustomerReviewDashboard = () => {
  return (
    <Card className='col-span-1 lg:col-span-3'>
      <CardHeader>
        <CardTitle>Đánh giá mới từ khách hàng</CardTitle>
      </CardHeader>
      <CardContent className='pl-2'></CardContent>
    </Card>
  )
}

export default CustomerReviewDashboard
