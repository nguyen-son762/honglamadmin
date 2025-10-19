import { useEffect } from 'react'
import z from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import get from 'lodash.get'
import { toast } from 'sonner'
import { MESSAGES } from '@/constants/app.constant'
import { Button } from '@/components/ui/button'
import { Form, FormField, FormItem, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import SelectImageBox from '@/components/shared/select-image-box'
import { useUpdateProductVariant } from '@/features/product/hooks/use-product-variant'
import {
  ProductVariantDef,
  ProductVariantUpdateFormData,
} from '@/features/product/types/product.type'

type ProductVariantSheetProps = {
  open: boolean
  selection?: ProductVariantDef
  onClose: () => void
}

export const variantUpdateSchema = z.object({
  documentId: z.string(),
  name: z
    .string()
    .min(1, 'Tên biến thể không được để trống')
    .min(3, 'Tên phải có ít nhất 3 ký tự'),
  price: z.string().nonempty(MESSAGES.REQUIRE),
  weight: z.string().nonempty(MESSAGES.REQUIRE),
  thumbnail: z.any().refine((val) => get(val, 'id'), MESSAGES.REQUIRE),
})

export type VariantUpdateFormData = z.infer<typeof variantUpdateSchema>

const initialData: VariantUpdateFormData = {
  documentId: 'vode05ky64egk4waopwaxc36',
  name: 'Mơ tươi (Mộc châu)',
  price: '',
  weight: '',
  thumbnail: null,
}

const UpdateProductVariantSheet = ({
  open,
  selection,
  onClose,
}: ProductVariantSheetProps) => {
  const form = useForm<VariantUpdateFormData>({
    resolver: zodResolver(variantUpdateSchema),
    defaultValues: {
      name: initialData.name,
      price: initialData.price,
      weight: initialData.weight?.toString() || '',
      thumbnail: initialData.thumbnail,
    },
  })
  const { mutateAsync, isPending } = useUpdateProductVariant()

  const onSubmit = async (data: VariantUpdateFormData) => {
    try {
      if (!selection) return
      const req: ProductVariantUpdateFormData = {
        name: data.name,
        price: Number(data.price),
        weight: Number(data.weight),
        thumbnail: get(data.thumbnail, 'id'),
      }
      await mutateAsync({
        id: selection.documentId,
        data: req,
      })
      toast.success('Cập nhật biến thể thành công')
      onClose()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Đã xảy ra lỗi')
    }
  }
  useEffect(() => {
    if (selection) {
      form.reset({
        documentId: selection.documentId,
        name: selection.name,
        price: selection.price?.toString() || '',
        weight: selection.weight?.toString() || '',
        thumbnail: selection.thumbnail,
      })
    }
  }, [selection])

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className='p-4'>
        <div>
          <div>
            <div className='text-lg font-medium'>Thông tin biến thể</div>
            <div className='text-sm text-gray-500'>
              Cập nhật tên, giá, khối lượng và hình ảnh sản phẩm
            </div>
          </div>
          <div className='mt-6'>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className='space-y-6'
              >
                <FormField
                  control={form.control}
                  name='name'
                  render={({ field }) => (
                    <FormItem>
                      <Label htmlFor='name'>Tên biến thể *</Label>
                      <input
                        id='name'
                        placeholder='Nhập tên biến thể'
                        className='border-input bg-background ring-offset-background placeholder:text-muted-foreground focus-visible:ring-ring flex h-10 w-full rounded-md border px-3 py-2 text-base focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm'
                        {...field}
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name='price'
                  render={({ field }) => (
                    <FormItem>
                      <Label htmlFor='price'>Giá (VNĐ) *</Label>
                      <Input {...field} type='number' />
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name='weight'
                  render={({ field }) => (
                    <FormItem>
                      <Label htmlFor='weight'>Khối lượng (g)</Label>
                      <Input {...field} type='number' />
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name='thumbnail'
                  render={({ field }) => (
                    <FormItem>
                      <Label htmlFor='weight'>Khối lượng (kg)</Label>
                      <SelectImageBox
                        value={field.value}
                        onChange={field.onChange}
                      />
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Submit Button */}
                <div className='flex gap-3'>
                  <Button type='submit' loading={isPending} className='flex-1'>
                    Cập nhật
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export default UpdateProductVariantSheet
