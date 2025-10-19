import { FC, useEffect, useState } from 'react'
import { z } from 'zod'
import { useFieldArray, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate, useRouter } from '@tanstack/react-router'
import { IconReload } from '@tabler/icons-react'
import { LocaleDef } from '@/types/app.type'
import {
  DndContext,
  DragEndEvent,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import slugify from 'react-slugify'
import { toast } from 'sonner'
import { cn } from '@/lib/utils'
import { useCheckSlug } from '@/hooks/use-slug'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import CurrencyInputNumber from '@/components/ui/input-currency'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Switch } from '@/components/ui/switch'
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Textarea } from '@/components/ui/textarea'
import { Main } from '@/components/layout/main'
import CustomLoading from '@/components/shared/custom-loading'
import { DateTimePicker } from '@/components/shared/datetime-picker'
import LanguageSymbol from '@/components/shared/language-symbol'
import SelectImageBox from '@/components/shared/select-image-box'
import TextEditor from '@/components/shared/text-editor'
import ProductCategorySelect from '../components/product-category-select'
import ProductGroupSelect from '../components/product-group-select'
import ProductMaterial from '../components/product-material'
import ProductPurposes from '../components/product-purposes'
import ProductTastes from '../components/product-tastes'
import VariantItem from '../components/variant-item'
import {
  useCreateEnProduct,
  useCreateProduct,
  useProductDetail,
  useUpdateProduct,
} from '../hooks/use-product'
import { PRODUCT_DEFAULT_VALUE, productSchema } from '../schema/schema'
import { ProductGroupDef } from '../types/product-group.type'
import { ProductDef } from '../types/product.type'

type Props = {
  productId?: string
  locale: LocaleDef
  mode: 'create' | 'update'
}

const CreateProduct: FC<Props> = ({ productId, locale, mode }) => {
  const navigate = useNavigate()
  const router = useRouter()
  const [isExistSlug, setIsExistSlug] = useState(false)
  const [oldProductDetail, setOldProductDetail] = useState<ProductDef>()

  const {
    data: productDetail,
    isPending: isPendingDetail,
    error,
  } = useProductDetail(productId)
  const { mutateAsync: checkSlugMutation, isPending: isPendingCheckSlug } =
    useCheckSlug()

  const { mutateAsync, isPending } = useCreateProduct()
  const { mutateAsync: updateProductAsync, isPending: isPendingUpdate } =
    useUpdateProduct()
  const {
    mutateAsync: mutateCreateEnProduct,
    isPending: isPendingCreateEnProduct,
  } = useCreateEnProduct()
  const form = useForm<z.infer<typeof productSchema>>({
    resolver: zodResolver(productSchema),
    defaultValues: PRODUCT_DEFAULT_VALUE,
    mode: 'onChange',
  })

  const checkSlug = () => {
    const slug = form.getValues('slug')
    if (mode === 'update' && oldProductDetail?.slug === slug) {
      setIsExistSlug(false)
      return
    }
    if (!slug) return
    checkSlugMutation(slug).then((res) => {
      setIsExistSlug(Boolean(res && res?.slug))
    })
  }
  const handleGenerateSlug = () => {
    const slug = slugify(form.getValues('name'))
    form.setValue('slug', slug)
    checkSlug()
  }

  const handleSubmit = async () => {
    const isFormValid = await form.trigger()
    if (form.getValues('productVariants').length < 1) {
      toast.error('Vui lòng thêm ít nhất 1 biến thể')
      return
    }
    if (!isFormValid) {
      return
    }
    if (isExistSlug) return
    const data = form.getValues()
    const req: any = {
      name: data.name,
      slogan: data.slogan,
      sku: data.sku,
      slug: data.slug,
      price: +data.price,
      priceMarket: data.priceMarket ? +data.priceMarket : undefined,
      description: data.description,
      // addon: data.addon,
      productInfo: data.productInfo,
      content: data.content,
      saleInfo: data.saleInfo,
      thumbnail: data.thumbnail?.id,
      category: data.category?.id,
      groups: data?.groups?.map((item: ProductGroupDef) => item.id),
      seo: {
        title: data.seo?.title || '',
        description: data.seo?.description || '',
        thumbnail: data.seo?.thumbnail?.id,
        keyword: data.seo?.keyword || '',
      },
      publicTime: data.publicTime,
      author: data.author,
      type: data.type,
      vat: data.vat ? +data.vat : undefined,
      totalView: data.totalView ? +data.totalView : undefined,
      rating: data.rating ? +data.rating : undefined,
      totalReview: data.totalReview ? +data.totalReview : undefined,
      orderNumber: data.orderNumber ? +data.orderNumber : undefined,
      productMaterial:
        data.productMaterial.length > 0 ? data.productMaterial[0] : undefined,
      product_tastes: data.productTastes,
      product_purposes: data.productPurposes,
      productVariants:
        data.type === 'configable'
          ? data.productVariants.map((item) => item?.detail?.id)
          : [data.productVariants[0]?.detail?.id],
      isPublic: data.isPublic,
    }
    switch (locale) {
      case 'vi':
        if (mode === 'update' && productDetail) {
          await updateProductAsync({
            id: productDetail?.documentId,
            data: req,
          })
        }
        if (mode === 'create') {
          await mutateAsync(req)
          form.reset(PRODUCT_DEFAULT_VALUE)
        }
        navigate({
          to: '/product',
        })
        break
      case 'en':
        if (productDetail) {
          await mutateCreateEnProduct({
            id: productDetail?.documentId,
            data: req,
          })
          navigate({
            to: '/product',
          })
        }
        break
      default:
        break
    }
  }

  useEffect(() => {
    if (mode === 'update' && productDetail) {
      const product =
        locale === 'vi' ? productDetail : productDetail.localizations[0]
      form.reset({
        id: product.id,
        name: product.name,
        slogan: product.slogan,
        sku: product.sku,
        slug: product.slug,
        price: product.price,
        priceMarket: product.priceMarket || '',
        description: product.description || '',
        productMaterial: product.productMaterial
          ? [product.productMaterial.id]
          : [],
        productTastes: product.productTastes.map((taste: any) => taste.id),
        type: product.type as 'simple' | 'configable',

        productPurposes: product.productPurposes?.map(
          (purpose: any) => purpose.id
        ),
        variants: product?.productVariants
          ?.map((variant) => variant.name)
          .join('\n'),
        productVariants: product.productVariants.length
          ? product.productVariants.map((variant) => {
              return {
                id: variant.id,
                documentId: variant.documentId,
                name: variant.name,
                orderNumber: variant.orderNumber?.toString(),
                priceMarket: variant.priceMarket,
                variant: variant.name,
                price: variant.price,
                thumbnail: variant.thumbnail,
                weight: variant.weight,
                sku: variant.sku,
                detail: variant,
              }
            })
          : [
              {
                detail: undefined,
              },
            ],
        category: {
          ...product.category,
          publicTime: product.category?.publicTime || undefined,
          orderNumber: product.category?.orderNumber?.toString() || undefined,
        },
        groups: product.groups || [],
        thumbnail: product.thumbnail,
        seo: {
          title: product.seo?.title || '',
          description: product.seo?.description || '',
          thumbnail: product.seo?.thumbnail,
          keyword: product.seo?.keyword || '',
        },
        productInfo: product.productInfo,
        content: product.content,
        saleInfo: product.saleInfo,
        isPublic: product.isPublic,
        publicTime: product.publicTime,
        orderNumber: product.orderNumber ?? '',
        totalView: product.totalView ?? '',
        author: product.author ?? '',
        rating: product.rating?.toString() ?? '',
        totalReview: product.totalReview?.toString() ?? '',
        // addon: product.addon,
        vat: product.vat?.toString() ?? '',
      })
      setOldProductDetail(product)
      return
    }
    if (mode === 'create') {
      form.reset({
        ...PRODUCT_DEFAULT_VALUE,
        publicTime: PRODUCT_DEFAULT_VALUE.publicTime,
      })
    }
  }, [productDetail, locale, form, mode])

  const {
    fields: fieldsProductVariants,
    remove: removeProductVariants,
    append: appendProductVariants,
    move: moveProductVariants,
  } = useFieldArray({
    control: form.control,
    name: 'productVariants',
  })

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (active.id !== over?.id) {
      const oldIndex = fieldsProductVariants.findIndex(
        (field) => field.id === active.id
      )
      const newIndex = fieldsProductVariants.findIndex(
        (field) => field.id === over?.id
      )

      moveProductVariants(oldIndex, newIndex)

      // Cập nhật orderNumber sau khi di chuyển
      const currentVariants = form.getValues('productVariants')
      const reorderedVariants = arrayMove(currentVariants, oldIndex, newIndex)

      reorderedVariants.forEach((_variant, index) => {
        form.setValue(
          `productVariants.${index}.orderNumber`,
          (index + 1).toString()
        )
      })
    }
  }

  if (error && productId) {
    return null
  }

  if (isPendingDetail && productId) {
    return (
      <div className='mt-20'>
        <CustomLoading />
      </div>
    )
  }

  return (
    <Main>
      <div>
        <Form {...form}>
          <div className='inline-flex w-full gap-5'>
            <div className='flex-1'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                  <h3>
                    {mode === 'update'
                      ? 'Cập nhật sản phẩm'
                      : 'Thêm mới sản phẩm'}
                  </h3>
                  <LanguageSymbol value={locale} />
                </div>
                <div className='flex justify-end gap-3'>
                  <Button
                    variant='outline'
                    type='button'
                    onClick={() => {
                      if (window.history.length > 1) {
                        router.history.back()
                      } else {
                        navigate({
                          to: '/product',
                        })
                      }
                    }}
                  >
                    Trở về
                  </Button>
                  <Button
                    loading={
                      isPending || isPendingUpdate || isPendingCreateEnProduct
                    }
                    onClick={handleSubmit}
                  >
                    Xác nhận
                  </Button>
                </div>
              </div>
              <div className='mt-3'>
                <div className='space-y-5'>
                  <div className='grid grid-cols-2 gap-3'>
                    <FormField
                      control={form.control}
                      name='name'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tiêu đề sản phẩm</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className='flex items-end gap-2'>
                      <FormField
                        control={form.control}
                        name='slug'
                        render={({ field }) => (
                          <FormItem className='flex-1'>
                            <FormLabel>Slug</FormLabel>
                            <FormControl>
                              <Input
                                placeholder='Nhập slug'
                                {...field}
                                onBlur={checkSlug}
                              />
                            </FormControl>
                            {isExistSlug ? (
                              <p className='text-destructive absolute -bottom-4 left-0 text-xs'>
                                Slug đã tồn tại
                              </p>
                            ) : (
                              <FormMessage />
                            )}
                          </FormItem>
                        )}
                      />
                      <IconReload
                        className={cn(
                          'mb-1 cursor-pointer text-gray-500',
                          isPendingCheckSlug && 'animate-spin'
                        )}
                        size={23}
                        onClick={handleGenerateSlug}
                      />
                    </div>
                  </div>

                  <div className='grid grid-cols-2 gap-3'>
                    <FormField
                      control={form.control}
                      name='sku'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mã sản phẩm (SKU)</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name='slogan'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Câu slogan</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />{' '}
                  </div>

                  <div className='grid grid-cols-3 gap-3'>
                    <FormField
                      control={form.control}
                      name='price'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Giá bán trên web</FormLabel>
                          <FormControl>
                            <CurrencyInputNumber
                              allowNegativeValue={false}
                              allowDecimals={false}
                              value={field.value?.toString()}
                              onValueChange={(val) => field.onChange(val || '')}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name='priceMarket'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Giá thị trường</FormLabel>
                          <FormControl>
                            <CurrencyInputNumber
                              allowNegativeValue={false}
                              allowDecimals={false}
                              value={field.value?.toString()}
                              onValueChange={(val) => field.onChange(val || '')}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name='vat'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Thuế giá trị gia tăng (VAT)</FormLabel>
                          <FormControl>
                            <CurrencyInputNumber
                              allowNegativeValue={false}
                              allowDecimals={false}
                              value={field.value?.toString()}
                              onValueChange={(val) =>
                                field.onChange(
                                  val !== undefined && val !== null ? val : ''
                                )
                              }
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name='description'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mô tả</FormLabel>
                        <FormControl>
                          <Textarea rows={3} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  {/* <FormField
                    control={form.control}
                    name='addon'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Bộ quà tặng bao gồm</FormLabel>
                        <FormControl>
                          <Textarea rows={3} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  /> */}

                  <FormField
                    control={form.control}
                    name='productInfo'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tóm tắt về sản phẩm</FormLabel>
                        <FormControl>
                          <TextEditor
                            value={field.value ?? ''}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='content'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Thông tin sản phẩm</FormLabel>
                        <FormControl>
                          <TextEditor
                            value={field.value ?? ''}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='saleInfo'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Thông tin khuyến mại</FormLabel>
                        <FormControl>
                          <TextEditor
                            value={field.value ?? ''}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Card className='mb-5'>
                    <CardContent>
                      <p className='mb-1 font-semibold'>
                        Sản phẩm này có nhiều kích thước, khối lượng hay màu sắc
                        khác nhau không
                      </p>
                      <div className='mt-3 space-y-3'>
                        <FormField
                          control={form.control}
                          name='type'
                          render={({ field }) => (
                            <FormItem>
                              <FormControl>
                                <RadioGroup
                                  value={String(field.value)}
                                  onValueChange={(v) => field.onChange(v)}
                                >
                                  <div className='flex items-start gap-3'>
                                    <RadioGroupItem id='r1' value={'simple'} />
                                    <Label
                                      htmlFor='r1'
                                      className='flex flex-col items-start justify-start'
                                    >
                                      <p>Có 1 biến thể</p>
                                      <p className='text-sm font-light text-gray-500'>
                                        Nếu sản phẩm chỉ có một kích thước, khối
                                        lượng hay màu sắc thì bạn có thể thêm
                                        các ảnh chi tiết của sản phẩm này ở khối
                                        Các ảnh chi tiết phía dưới
                                      </p>
                                    </Label>
                                  </div>
                                  {form.getValues('type') === 'simple' && (
                                    <>
                                      <div>
                                        <Table classContainer='overflow-visible border rounded-md'>
                                          <TableHeader>
                                            <TableRow>
                                              <TableHead className='w-[260px]'>
                                                Mã sản phẩm (SKU)
                                              </TableHead>
                                              <TableHead>
                                                Tên biến thể
                                              </TableHead>
                                              <TableHead>
                                                Loại sản phẩm
                                              </TableHead>
                                              <TableHead>
                                                Khối lượng (g)
                                              </TableHead>
                                              <TableHead>Giá bán</TableHead>
                                              <TableHead>
                                                Giá thị trường
                                              </TableHead>
                                              <TableHead className='text-center'>
                                                Ảnh
                                              </TableHead>
                                              <TableHead className='text-center'></TableHead>
                                            </TableRow>
                                          </TableHeader>

                                          <TableBody>
                                            {fieldsProductVariants
                                              .slice(0, 1)
                                              .map((field, index) => {
                                                return (
                                                  <VariantItem
                                                    simple
                                                    key={field.id}
                                                    form={form}
                                                    index={index}
                                                    remove={
                                                      removeProductVariants
                                                    }
                                                  />
                                                )
                                              })}
                                          </TableBody>
                                        </Table>
                                      </div>
                                    </>
                                  )}
                                  <div className='flex items-start gap-3'>
                                    <RadioGroupItem
                                      id='r2'
                                      value={'configable'}
                                    />
                                    <Label
                                      htmlFor='r2'
                                      className='flex flex-col items-start justify-start'
                                    >
                                      <p>Có nhiều biến thể</p>
                                      <p className='text-sm font-light text-gray-500'>
                                        Quản lý danh sách các biến thể của sản
                                        phẩm này ở đây
                                      </p>
                                    </Label>
                                  </div>
                                </RadioGroup>
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>

                      {form.watch('type') === 'configable' && (
                        <>
                          <div className='mt-3'>
                            <Table classContainer='overflow-visible border rounded-md'>
                              <TableHeader>
                                <TableRow>
                                  <TableHead className='w-10'></TableHead>
                                  <TableHead className='w-16 text-center'>
                                    Thứ tự
                                  </TableHead>
                                  <TableHead className='w-[260px]'>
                                    Mã sản phẩm (SKU)
                                  </TableHead>
                                  <TableHead>Tên biến thể</TableHead>
                                  <TableHead>Loại sản phẩm</TableHead>
                                  <TableHead>Khối lượng (g)</TableHead>
                                  <TableHead>Giá bán</TableHead>
                                  <TableHead>Giá thị trường</TableHead>
                                  <TableHead className='text-center'>
                                    Ảnh
                                  </TableHead>
                                  <TableHead className='text-center'></TableHead>
                                </TableRow>
                              </TableHeader>

                              <TableBody>
                                <DndContext
                                  sensors={sensors}
                                  collisionDetection={closestCenter}
                                  onDragEnd={handleDragEnd}
                                >
                                  <SortableContext
                                    items={fieldsProductVariants.map(
                                      (field) => field.id
                                    )}
                                    strategy={verticalListSortingStrategy}
                                  >
                                    {fieldsProductVariants.map(
                                      (field, index) => {
                                        return (
                                          <VariantItem
                                            key={field.id}
                                            form={form}
                                            index={index}
                                            remove={removeProductVariants}
                                          />
                                        )
                                      }
                                    )}
                                  </SortableContext>
                                </DndContext>
                              </TableBody>
                            </Table>
                          </div>
                          <div className='mt-4 flex justify-center'>
                            <Button
                              variant={'default'}
                              className='px-8'
                              onClick={() => {
                                const currentVariants =
                                  form.getValues('productVariants')
                                appendProductVariants({
                                  variant: '',
                                  name: '',
                                  sku: '',
                                  price: '',
                                  orderNumber: (
                                    currentVariants.length + 1
                                  ).toString(),
                                  priceMarket: '',
                                  thumbnail: '',
                                  weight: '',
                                })
                              }}
                            >
                              <span>Thêm biến thể</span>
                            </Button>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
            <div className='w-[400px]'>
              <Card className='mb-5'>
                <CardContent className='space-y-5'>
                  <FormField
                    control={form.control}
                    name='category'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Danh mục</FormLabel>
                        <FormControl>
                          <ProductCategorySelect
                            value={field.value}
                            onChange={field.onChange}
                            locale={locale}
                            isGetAll
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='groups'
                    render={({ field }) => (
                      <FormItem className='mt-3'>
                        <FormLabel>Nhóm</FormLabel>
                        <FormControl>
                          <ProductGroupSelect
                            values={field.value}
                            onChange={field.onChange}
                            locale={locale}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
              <Card className='mb-5'>
                <CardContent>
                  <FormField
                    control={form.control}
                    name='thumbnail'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ảnh đại diện</FormLabel>
                        <FormControl>
                          <SelectImageBox
                            value={field.value}
                            onChange={(file) => {
                              field.onChange(file)
                            }}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
              <Card className='mb-5'>
                <CardContent className='space-y-5'>
                  <FormField
                    control={form.control}
                    name='productTastes'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Vị</FormLabel>
                        <FormControl>
                          <ProductTastes
                            values={field.value}
                            onChange={field.onChange}
                            locale={locale}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='productMaterial'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Loại quả</FormLabel>
                        <FormControl>
                          <ProductMaterial
                            values={field.value}
                            onChange={field.onChange}
                            locale={locale}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='productPurposes'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mục đích</FormLabel>
                        <FormControl>
                          <ProductPurposes
                            values={field.value}
                            onChange={field.onChange}
                            locale={locale}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
              <Card className='mb-5'>
                <CardContent>
                  <p className='mb-1 text-lg font-medium'>Tối ưu SEO</p>
                  <div className='mt-3 space-y-3'>
                    <FormField
                      control={form.control}
                      name='seo.title'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Thẻ tiêu đề</FormLabel>
                          <FormControl>
                            <Input placeholder='Nhập tiêu đề' {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name='seo.keyword'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Từ khoá tìm kiếm</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name='seo.description'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Thẻ mô tả</FormLabel>
                          <FormControl>
                            <Textarea
                              rows={3}
                              placeholder='Nhập mô tả'
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name='seo.thumbnail'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Thumbnail</FormLabel>
                          <FormControl>
                            <SelectImageBox
                              value={field.value}
                              onChange={(file) => {
                                field.onChange(file)
                              }}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card className='mb-5'>
                <CardContent>
                  <div className='flex flex-col gap-4'>
                    <FormField
                      control={form.control}
                      name='publicTime'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Ngày đăng</FormLabel>
                          <FormControl>
                            <DateTimePicker
                              value={
                                field.value ? new Date(field.value) : undefined
                              }
                              onChange={(value) => {
                                field.onChange(value?.toISOString())
                              }}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name='author'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tác giả, nguồn</FormLabel>
                          <FormControl>
                            <Input {...field} value={field.value ?? ''} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className='grid grid-cols-2 gap-3'>
                      <FormField
                        control={form.control}
                        name='orderNumber'
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Thứ tự</FormLabel>
                            <FormControl>
                              <Input {...field} value={field.value ?? ''} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name='totalView'
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Lượt xem</FormLabel>
                            <FormControl>
                              <CurrencyInputNumber
                                allowNegativeValue={false}
                                allowDecimals={false}
                                value={field.value?.toString()}
                                onValueChange={(val) =>
                                  field.onChange(val || '')
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className='grid grid-cols-2 gap-3'>
                      <FormField
                        control={form.control}
                        name='rating'
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Số sao</FormLabel>
                            <FormControl>
                              <CurrencyInputNumber
                                {...field}
                                allowNegativeValue={false}
                                allowDecimals={false}
                                value={field.value?.toString()}
                                onValueChange={(val) =>
                                  field.onChange(val || '')
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name='totalReview'
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Số lượt đánh giá</FormLabel>
                            <FormControl>
                              <CurrencyInputNumber
                                allowNegativeValue={false}
                                allowDecimals={false}
                                value={field.value?.toString()}
                                onValueChange={(val) =>
                                  field.onChange(val || '')
                                }
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name='isPublic'
                      render={({ field }) => (
                        <FormItem className='inline-flex w-full items-center gap-5'>
                          <FormLabel>Công khai</FormLabel>
                          <FormControl>
                            <Switch
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              id='public'
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </Form>
      </div>
    </Main>
  )
}

export default CreateProduct
