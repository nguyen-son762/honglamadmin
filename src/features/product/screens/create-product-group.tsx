import { FC, useEffect, useState } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { IconReload } from '@tabler/icons-react'
import { LocaleDef } from '@/types/app.type'
import { NumericFormat } from 'react-number-format'
import slugify from 'react-slugify'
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
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import { Main } from '@/components/layout/main'
import CustomLoading from '@/components/shared/custom-loading'
import { DateTimePicker } from '@/components/shared/datetime-picker'
import LanguageSymbol from '@/components/shared/language-symbol'
import SelectImageBox from '@/components/shared/select-image-box'
import TextEditor from '@/components/shared/text-editor'
import {
  useCreateEnProductGroup,
  useCreateProductGroup,
  useProductGroupDetail,
  useUpdateProductGroup,
} from '../hooks/use-product-group'
import {
  PRODUCT_GROUP_DEFAULT_VALUE,
  productGroupSchema,
} from '../schema/product-group.schema'
import {
  CreateProductGroupReq,
  ProductGroupDef,
} from '../types/product-group.type'

type Props = {
  productGroupId?: string
  locale: LocaleDef
  mode: 'create' | 'update'
}

const CreateProductGroup: FC<Props> = ({ productGroupId, locale, mode }) => {
  const {
    data: productGroupDetail,
    isPending: isPendingDetail,
    error,
  } = useProductGroupDetail(productGroupId)
  const [oldProductGroupDetail, setOldProductGroupDetail] =
    useState<ProductGroupDef>()
  const [isExistSlug, setIsExistSlug] = useState(false)
  const { mutateAsync: checkSlugMutation, isPending: isPendingCheckSlug } =
    useCheckSlug()

  const { mutateAsync, isPending } = useCreateProductGroup()
  const { mutateAsync: updateProductGroupAsync, isPending: isPendingUpdate } =
    useUpdateProductGroup()
  const {
    mutateAsync: mutateCreateEnProductGroup,
    isPending: isPendingCreateEnProductGroup,
  } = useCreateEnProductGroup()
  const navigate = useNavigate()
  const form = useForm<z.infer<typeof productGroupSchema>>({
    resolver: zodResolver(productGroupSchema),
    defaultValues: PRODUCT_GROUP_DEFAULT_VALUE,
    mode: 'onChange',
  })

  const handleSubmit = async () => {
    const isFormValid = await form.trigger()
    if (!isFormValid) {
      return
    }
    if (isExistSlug) return
    const data = form.getValues()
    const { content, name, description, slug, isPublic, publicTime } = data
    const req: CreateProductGroupReq = {
      content,
      name,
      description,
      slug,
      isPublic,
      publicTime,
      thumbnail: data.thumbnail?.id,
      totalView: data.totalView
        ? Number(data.totalView.replace(/,/g, ''))
        : undefined,
      orderNumber: data.orderNumber
        ? Number(data.orderNumber.replace(/,/g, ''))
        : undefined,
      seo: {
        title: data.seo?.title || '',
        description: data.seo?.description || '',
        thumbnail: data.seo?.thumbnail?.id,
        keyword: data.seo?.keyword || '',
      },
    }
    switch (locale) {
      case 'vi':
        if (mode === 'update' && productGroupDetail) {
          await updateProductGroupAsync({
            id: productGroupDetail?.documentId,
            data: {
              ...req,
            },
          })
        }
        if (mode === 'create') {
          await mutateAsync(req)
          form.reset(PRODUCT_GROUP_DEFAULT_VALUE)
        }
        navigate({
          to: '/product/group',
        })
        break
      case 'en':
        if (productGroupDetail) {
          await mutateCreateEnProductGroup({
            id: productGroupDetail?.documentId,
            data: req,
          })
          navigate({
            to: '/product/group',
          })
        }
        break
      default:
        break
    }
  }

  const checkSlug = () => {
    const slug = form.getValues('slug')
    if (mode === 'update' && oldProductGroupDetail?.slug === slug) {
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

  useEffect(() => {
    if (mode === 'update' && productGroupDetail) {
      const productGroup =
        locale === 'vi'
          ? productGroupDetail
          : productGroupDetail.localizations[0]
      form.reset({
        ...productGroup,
        orderNumber: productGroup.orderNumber?.toString() || '',
        totalView: productGroup.totalView?.toString() || '',
        content: String(productGroup.content || ''),
      })
      setOldProductGroupDetail(productGroup)
    }
  }, [productGroupDetail, locale])

  if (error && productGroupId) {
    return null
  }

  if (isPendingDetail && productGroupId) {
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
                      ? 'Cập nhật nhóm sản phẩm'
                      : 'Thêm mới nhóm sản phẩm'}
                  </h3>
                  <LanguageSymbol value={locale} />
                </div>
                <div className='flex justify-end gap-3'>
                  <Button
                    variant='outline'
                    type='button'
                    onClick={() => {
                      navigate({
                        to: '/product/group',
                      })
                    }}
                  >
                    Trở về
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    loading={
                      isPending ||
                      isPendingUpdate ||
                      isPendingCreateEnProductGroup
                    }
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
                          <FormLabel>Tên nhóm</FormLabel>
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
                              <Input {...field} onBlur={checkSlug} />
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

                  <FormField
                    control={form.control}
                    name='description'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Mô tả ngắn</FormLabel>
                        <FormControl>
                          <Textarea rows={3} {...field} />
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
                        <FormLabel>Chi tiết</FormLabel>
                        <FormControl>
                          <TextEditor
                            value={field.value}
                            onChange={field.onChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name='thumbnail'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Thumbnail</FormLabel>
                        <FormControl>
                          <div className='w-[320px]'>
                            <SelectImageBox
                              value={field.value}
                              onChange={(file) => {
                                field.onChange(file)
                              }}
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
            </div>
            <div className='w-[400px]'>
              <Card className='mb-5'>
                <CardContent>
                  <p className='mb-1 text-lg font-medium'>Tối ưu SEO</p>
                  <div className='mt-3 space-y-5'>
                    <FormField
                      control={form.control}
                      name='seo.title'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Thẻ tiêu đề (title)</FormLabel>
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
                          <FormLabel>Thẻ mô tả (meta description)</FormLabel>
                          <FormControl>
                            <Textarea rows={3} {...field} />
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
                          <FormLabel>Thẻ từ khóa (meta keyword)</FormLabel>
                          <FormControl>
                            <Input {...field} />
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
                            <div className='w-[320px]'>
                              <SelectImageBox
                                value={field.value}
                                onChange={(file) => {
                                  field.onChange(file)
                                }}
                              />
                            </div>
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
                    <div className='grid grid-cols-2 gap-3'>
                      <FormField
                        control={form.control}
                        name='publicTime'
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Ngày đăng</FormLabel>
                            <FormControl>
                              <DateTimePicker
                                value={
                                  field.value
                                    ? new Date(field.value)
                                    : undefined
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
                        name='orderNumber'
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Thứ tự</FormLabel>
                            <FormControl>
                              <NumericFormat
                                value={field.value}
                                customInput={Input}
                                thousandSeparator
                                onChange={field.onChange}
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
                        name='totalView'
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Số lượt xem</FormLabel>
                            <FormControl>
                              <NumericFormat
                                value={field.value}
                                customInput={Input}
                                thousandSeparator
                                onChange={field.onChange}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name='maxOfPost'
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Số bài viết tối đa</FormLabel>
                            <FormControl>
                              <NumericFormat
                                value={field.value}
                                customInput={Input}
                                thousandSeparator
                                onChange={field.onChange}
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
                            <div className='flex items-center'>
                              <Switch
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                id='public'
                              />
                            </div>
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

export default CreateProductGroup
