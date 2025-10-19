import { format } from 'date-fns'
import { UseFormReturn } from 'react-hook-form'
import { vi } from 'date-fns/locale'
import { CalendarIcon, Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { CreateVoucherFormData } from '../schema/voucher.schema'

const FormVoucher = ({
  form,
  onSubmit,
  isPending,
  buttonLabel,
  onClose,
}: {
  form: UseFormReturn<CreateVoucherFormData>
  onSubmit: (data: CreateVoucherFormData) => void
  isPending: boolean
  buttonLabel: string
  onClose: () => void
}) => {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-6'>
        <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
          {/* Is Active */}
          <FormField
            control={form.control}
            name='is_active'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Trạng thái hoạt động</FormLabel>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
          {/* Mã Code */}
          <FormField
            control={form.control}
            name='code'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mã Code *</FormLabel>
                <FormControl>
                  <Input placeholder='Nhập mã code voucher' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Title */}
          <FormField
            control={form.control}
            name='title'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Tiêu đề *</FormLabel>
                <FormControl>
                  <Input placeholder='Nhập tiêu đề voucher' {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        {/* Description */}
        <FormField
          control={form.control}
          name='description'
          render={({ field }) => (
            <FormItem>
              <FormLabel>Mô tả *</FormLabel>
              <FormControl>
                <Textarea
                  placeholder='Nhập mô tả voucher'
                  className='min-h-[100px]'
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='grid grid-cols-1 items-start justify-items-center gap-2 md:grid-cols-3'>
          {/* Discount Type */}
          <FormField
            control={form.control}
            name='discount_type'
            render={({ field }) => (
              <FormItem className='w-full'>
                <FormLabel>Loại giảm giá *</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl className='w-full'>
                    <SelectTrigger>
                      <SelectValue placeholder='Chọn loại giảm giá' />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value='PERCENT'>Phần trăm (%)</SelectItem>
                    <SelectItem value='AMOUNT'>Số tiền (VNĐ)</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Discount Value */}
          <FormField
            control={form.control}
            name='discount_value'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Giá trị giảm giá *</FormLabel>
                <FormControl>
                  <Input
                    type='number'
                    placeholder='Nhập giá trị giảm giá'
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {/* Max Discount Amount */}
          <FormField
            control={form.control}
            name='max_discount_amount'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Số tiền giảm tối đa (VNĐ) *</FormLabel>
                <FormControl>
                  <Input
                    type='number'
                    placeholder='Nhập số tiền giảm tối đa'
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormDescription className='text-[11px]'>
                  Nhập 0 để không set số tiền giảm tối đa
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
          {/* Start Date */}
          <FormField
            control={form.control}
            name='start_date'
            render={({ field }) => (
              <FormItem className='flex flex-col'>
                <FormLabel>Ngày bắt đầu</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant='outline'
                        className={cn(
                          'w-full pl-3 text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        {field.value ? (
                          format(new Date(field.value), 'dd/MM/yyyy', {
                            locale: vi,
                          })
                        ) : (
                          <span>Chọn ngày bắt đầu</span>
                        )}
                        <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className='w-auto p-0' align='start'>
                    <Calendar
                      mode='single'
                      selected={field.value ? new Date(field.value) : undefined}
                      onSelect={(date) =>
                        field.onChange(date ? format(date, 'yyyy-MM-dd') : '')
                      }
                      disabled={(date) => date < new Date('1900-01-01')}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* End Date */}
          <FormField
            control={form.control}
            name='end_date'
            render={({ field }) => (
              <FormItem className='flex flex-col'>
                <FormLabel>Ngày kết thúc</FormLabel>
                <Popover>
                  <PopoverTrigger asChild>
                    <FormControl>
                      <Button
                        variant='outline'
                        className={cn(
                          'w-full pl-3 text-left font-normal',
                          !field.value && 'text-muted-foreground'
                        )}
                      >
                        {field.value ? (
                          format(new Date(field.value), 'dd/MM/yyyy', {
                            locale: vi,
                          })
                        ) : (
                          <span>Chọn ngày kết thúc</span>
                        )}
                        <CalendarIcon className='ml-auto h-4 w-4 opacity-50' />
                      </Button>
                    </FormControl>
                  </PopoverTrigger>
                  <PopoverContent className='w-auto p-0' align='start'>
                    <Calendar
                      mode='single'
                      selected={field.value ? new Date(field.value) : undefined}
                      onSelect={(date) =>
                        field.onChange(date ? format(date, 'yyyy-MM-dd') : '')
                      }
                      disabled={(date) => date < new Date('1900-01-01')}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-3'>
          {/* Usage Limit */}
          <FormField
            control={form.control}
            name='usage_limit'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Giới hạn sử dụng *</FormLabel>
                <FormControl>
                  <Input
                    type='number'
                    placeholder='Nhập giới hạn sử dụng'
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormDescription className='text-[11px]'>
                  Nhập 0 để không set Giới hạn
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Used Count */}
          <FormField
            control={form.control}
            name='used_count'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Số lần đã sử dụng</FormLabel>
                <FormControl>
                  <Input
                    type='number'
                    placeholder='Nhập số lần đã sử dụng'
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormDescription className='text-[11px]'>
                  Nhập 0 để không set Số lần đã sử dụng
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Per User Limit */}
          <FormField
            control={form.control}
            name='usage_limit'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Giới hạn mỗi người dùng *</FormLabel>
                <FormControl>
                  <Input
                    type='number'
                    placeholder='Nhập giới hạn mỗi người dùng'
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormDescription className='text-[11px]'>
                  Nhập 0 để không set Giới hạn
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className='flex flex-col gap-3'>
          <p className='text-primary text-sm font-bold'>Điều kiện áp dụng</p>
          <FormField
            control={form.control}
            name='min_order_value'
            render={({ field }) => (
              <FormItem>
                <FormLabel>Giới hạn đơn hàng tối thiểu *</FormLabel>
                <FormControl>
                  <Input
                    type='number'
                    placeholder='Nhập số giá trị đơn hàng tối thiểu'
                    {...field}
                    onChange={(e) => field.onChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormDescription className='text-[11px]'>
                  Nhập 0 để không set Giới hạn tối thiểu
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className='flex justify-end space-x-4'>
          <Button type='button' variant='outline' onClick={onClose}>
            Hủy
          </Button>
          <Button type='submit' disabled={isPending}>
            {isPending && <Loader2 className='animate-spin' />}
            {buttonLabel}
          </Button>
        </div>
      </form>
    </Form>
  )
}

export default FormVoucher
