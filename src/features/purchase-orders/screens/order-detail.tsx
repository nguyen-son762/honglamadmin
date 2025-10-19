import { FC, useEffect, useState } from 'react'
import { LocaleDef } from '@/types/app.type'
import { formatCurrency } from '@/lib/utils'
import { formatDateVi } from '@/utils/date'
import { DatetimePattern } from '@/constants/date.constants'
import { Card, CardContent } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Textarea } from '@/components/ui/textarea'
import { Main } from '@/components/layout/main'
import CustomLoading from '@/components/shared/custom-loading'
import OrderStatusGroup from '../components/order-status'
import PaymentMethodGroup from '../components/payment-method'
import { useOrderDetail } from '../hooks/use-order-detail'
import { OrderStatusDef } from '../types/order-status'

type Props = {
  orderId?: string
  locale?: LocaleDef
}

const OrderDetail: FC<Props> = ({ orderId }) => {
  const { data: orderDetail, isPending: isPendingDetail } =
    useOrderDetail(orderId)
  const [paymentMethod, setPaymentMethod] = useState('')
  const [currentOrderStatus, setCurrentOrderStatus] = useState('')
  useEffect(() => {
    setPaymentMethod(orderDetail?.paymentMethod.documentId || '')
    setCurrentOrderStatus(orderDetail?.orderStatus.documentId || '')
  }, [orderDetail])

  if (isPendingDetail) return <CustomLoading />

  return (
    <Main>
      <div className='mb-5 flex items-center justify-between'>
        <div className='flex flex-col gap-2'>
          <h5>Đơn hàng: {orderDetail?.orderCode}</h5>
          <p className='text-sm text-gray-500'>
            Ngày đặt:{' '}
            {formatDateVi(
              orderDetail?.createdAt,
              DatetimePattern.DEFAULT_PATTERN
            )}
          </p>
        </div>
        {/* <Button>
          <IconPencil />
          Lưu
        </Button> */}
      </div>

      <div className='flex gap-4'>
        <div className='flex-1'>
          <div className='grid grid-cols-2 gap-4 text-sm'>
            <Card className='mb-4'>
              <CardContent>
                <div className='mb-2 flex flex-wrap gap-2'>
                  Trạng thái thanh toán:{' '}
                  {orderDetail?.isPaid ? (
                    <div className='text-[#28a745]'>Đã thanh toán</div>
                  ) : (
                    <div className='text-[#ffc107]'>Chưa thanh toán</div>
                  )}
                </div>
                <p className='mb-2'>Phương thức </p>
                <PaymentMethodGroup
                  value={paymentMethod}
                  onChange={setPaymentMethod}
                />
              </CardContent>
            </Card>
            <Card className='mb-4'>
              <CardContent>
                <OrderStatusGroup
                  orderStatus={orderDetail?.orderStatus as OrderStatusDef}
                  value={currentOrderStatus}
                  onChange={setCurrentOrderStatus}
                />
              </CardContent>
            </Card>
          </div>
          <Card className='mb-4'>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Sản phẩm</TableHead>
                    <TableHead>Số lượng</TableHead>
                    <TableHead>Đơn giá</TableHead>
                    <TableHead>VAT</TableHead>

                    <TableHead>Thành tiền</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orderDetail?.orderItems.map((item) => (
                    <TableRow key={item.documentId}>
                      <TableCell>{item.productName}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>
                        {formatCurrency(
                          typeof +item.subtotal === 'number' &&
                            typeof +item.quantity === 'number' &&
                            +item.quantity !== 0
                            ? +item.subtotal / +item.quantity
                            : 0
                        )}
                      </TableCell>
                      <TableCell>{formatCurrency(+item.taxtAmount)}</TableCell>
                      <TableCell>
                        {formatCurrency(+item.subtotal + +item.taxtAmount)}
                      </TableCell>
                    </TableRow>
                  ))}
                  {orderDetail?.orderItems.length &&
                    orderDetail?.orderItems.length > 0 && (
                      <TableRow>
                        <TableCell colSpan={5} className='space-y-2'>
                          <div className='flex justify-end gap-2'>
                            Tổng tiền sản phẩm:
                            <p>{formatCurrency(orderDetail?.totalAmount)}</p>
                          </div>
                          <div className='flex justify-end gap-2'>
                            Tổng thuế VAT:{' '}
                            <p>{formatCurrency(orderDetail?.taxAmount || 0)}</p>
                          </div>
                          <div className='flex justify-end gap-2'>
                            <p>
                              Giảm giá khuyến mãi:{' '}
                              {formatCurrency(orderDetail?.discountAmount || 0)}
                            </p>
                          </div>
                          <div className='flex justify-end gap-2'>
                            Tổng tiền cần thanh toán:{' '}
                            <p>
                              {formatCurrency(
                                +orderDetail?.totalAmount +
                                  (+orderDetail?.taxAmount || 0) -
                                  (+orderDetail?.discountAmount || 0)
                              )}
                            </p>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
          <Card className='mb-2'>
            <CardContent className='text-sm'>
              <div className='mb-2 flex gap-2'>
                Ghi chú của nhân viên xử lý đơn hàng
              </div>
              <Textarea rows={3} />
            </CardContent>
          </Card>
        </div>

        <div className='w-[400px]'>
          <Card className='mb-4'>
            <CardContent className='text-sm'>
              <div className='mb-2 flex gap-2'>
                <div className='flex-shrink-0 whitespace-nowrap'>
                  Thông tin người nhận:
                </div>
                <p>{orderDetail?.customerName}</p>
              </div>
              <div className='mb-2 flex gap-2'>
                <div className='flex-shrink-0 whitespace-nowrap'>Địa chỉ:</div>
                <p className='text-wrap'>
                  {orderDetail?.customerAddress +
                    ' ' +
                    orderDetail?.customerWard +
                    ' ' +
                    orderDetail?.customerDistrict +
                    ' ' +
                    orderDetail?.customerCity}
                </p>
              </div>
              <div className='mb-2 flex gap-2'>
                <div className='flex-shrink-0 whitespace-nowrap'>
                  Số điện thoại:
                </div>
                <p>{orderDetail?.customerPhone}</p>
              </div>
              <div className='mb-2 flex gap-2'>
                <div className='flex-shrink-0 whitespace-nowrap'>Email:</div>
                <p>{orderDetail?.customerEmail}</p>
              </div>
              <div className='mb-2 flex gap-2'>
                <div className='flex-shrink-0 whitespace-nowrap'>Ghi chú:</div>
                <p>{orderDetail?.orderNote}</p>
              </div>
            </CardContent>
          </Card>
          <Card className='mb-2'>
            <CardContent className='text-sm'>
              <div className='mb-2 flex gap-2'>
                <div className='flex-shrink-0 whitespace-nowrap'>
                  Thông tin khách đặt:
                </div>
                <p>{orderDetail?.user.fullname}</p>
              </div>

              <div className='mb-2 flex gap-2'>
                <div className='flex-shrink-0 whitespace-nowrap'>
                  Số điện thoại:
                </div>
                <p>{orderDetail?.user.phoneNumber}</p>
              </div>
              <div className='mb-2 flex gap-2'>
                <div className='flex-shrink-0 whitespace-nowrap'>Email:</div>
                <p>{orderDetail?.user.email}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Main>
  )
}

export default OrderDetail
