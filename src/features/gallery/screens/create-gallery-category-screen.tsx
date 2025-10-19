import { FC, useEffect, useState } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { IconReload } from '@tabler/icons-react'
import { LocaleDef } from '@/types/app.type'
import get from 'lodash.get'
import { NumericFormat } from 'react-number-format'
import slugify from 'react-slugify'
import { cn } from '@/lib/utils'
import { getNumber } from '@/utils/number'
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
import GalleryCategorySingleSelect from '@/features/gallery/components/gallery-category-single-select'
import {
  useCreateEnGalleryCategory,
  useCreateGalleryCategory,
  useGalleryCategoryDetail,
  useUpdateGalleryCategory,
} from '@/features/gallery/hooks/use-gallery-category'
import {
  GALLERY_CATEGORY_DEFAULT_VALUE,
  galleryCategorySchema,
} from '@/features/gallery/schema/gallery-category.schema'
import {
  CreateGalleryCategoryReq,
  GalleryCategoryDef,
} from '@/features/gallery/types/gallery-category.type'

type Props = {
  galleryCategoryId?: string
  locale: LocaleDef
  mode: 'create' | 'update'
}

const CreateGalleryCategoryCategoryScreen: FC<Props> = ({
  galleryCategoryId,
  locale,
  mode,
}) => {
  const {
    data: galleryCategoryDetail,
    isPending: isPendingDetail,
    error,
  } = useGalleryCategoryDetail(galleryCategoryId)
  const [oldGalleryCategoryDetail, setOldGalleryCategoryDetail] =
    useState<GalleryCategoryDef>()
  const [isExistSlug, setIsExistSlug] = useState(false)
  const { mutateAsync: checkSlugMutation, isPending: isPendingCheckSlug } =
    useCheckSlug()
  const { mutateAsync, isPending } = useCreateGalleryCategory()
  const {
    mutateAsync: updateGalleryCategoryAsync,
    isPending: isPendingUpdate,
  } = useUpdateGalleryCategory()
  const {
    mutateAsync: mutateCreateEnGalleryCategory,
    isPending: isPendingCreateEnGalleryCategory,
  } = useCreateEnGalleryCategory()
  const navigate = useNavigate()
  const form = useForm<z.infer<typeof galleryCategorySchema>>({
    resolver: zodResolver(galleryCategorySchema),
    defaultValues: GALLERY_CATEGORY_DEFAULT_VALUE,
  })

  async function onSubmit(data: z.infer<typeof galleryCategorySchema>) {
    if (isExistSlug) return
    const req: CreateGalleryCategoryReq = {
      ...data,
      thumbnail: data.thumbnail?.id,
      totalView: getNumber(data.totalView),
      orderNumber: getNumber(data.orderNumber),
      parent: get(data, 'parent.id'),
      seo: {
        title: data.seo?.title || '',
        description: data.seo?.description || '',
        thumbnail: data.seo?.thumbnail?.id,
        keyword: data.seo?.keyword || '',
      },
    }
    switch (locale) {
      case 'vi':
        if (mode === 'update' && galleryCategoryDetail) {
          await updateGalleryCategoryAsync({
            id: galleryCategoryDetail?.documentId,
            data: {
              ...req,
            },
          })
        }
        if (mode === 'create') {
          await mutateAsync(req)
          form.reset(GALLERY_CATEGORY_DEFAULT_VALUE)
        }
        navigate({
          to: '/gallery/category',
        })
        break
      case 'en':
        if (galleryCategoryDetail) {
          await mutateCreateEnGalleryCategory({
            id: galleryCategoryDetail?.documentId,
            data: req,
          })
          navigate({
            to: '/gallery/category',
          })
        }
        break
      default:
        break
    }
  }
  const checkSlug = () => {
    const slug = form.getValues('slug')
    if (mode === 'update' && oldGalleryCategoryDetail?.slug === slug) {
      setIsExistSlug(false)
      return
    }
    if (!slug) return
    checkSlugMutation(slug).then((res) => {
      setIsExistSlug(Boolean(res && res?.slug))
    })
  }
  const handleGenerateSlug = () => {
    const slug = slugify(form.getValues('title'))
    form.setValue('slug', slug)
    checkSlug()
  }
  useEffect(() => {
    if (mode === 'update' && galleryCategoryDetail) {
      const galleryCategory =
        locale === 'vi'
          ? galleryCategoryDetail
          : galleryCategoryDetail.localizations[0]
      form.reset({
        ...galleryCategory,
        orderNumber: String(galleryCategory.orderNumber || ''),
        totalView: String(galleryCategory.totalView || ''),
        content: String(galleryCategory.content || ''),
      })
      setOldGalleryCategoryDetail(galleryCategory)
    }
  }, [galleryCategoryDetail, locale])

  if (error && galleryCategoryId) {
    return null
  }

  if (isPendingDetail && galleryCategoryId) {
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
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className='inline-flex w-full gap-5'>
              <div className='flex-1'>
                <div className='flex items-center justify-between'>
                  <div className='flex items-center gap-4'>
                    <h3>
                      {mode === 'update'
                        ? 'Cập nhật danh mục thư viện ảnh'
                        : 'Thêm mới danh mục thư viện ảnh'}
                    </h3>
                    <LanguageSymbol value={locale} />
                  </div>
                  <div className='flex justify-end gap-3'>
                    <Button
                      variant='outline'
                      type='button'
                      onClick={() => {
                        navigate({
                          to: '/gallery/category',
                        })
                      }}
                    >
                      Trở về
                    </Button>
                    <Button
                      type='submit'
                      loading={
                        isPending ||
                        isPendingUpdate ||
                        isPendingCreateEnGalleryCategory
                      }
                    >
                      Xác nhận
                    </Button>
                  </div>
                </div>
                <div className='mt-3'>
                  <div className='space-y-4'>
                    <div className='grid grid-cols-2 gap-3'>
                      <FormField
                        control={form.control}
                        name='title'
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Tiêu đề</FormLabel>
                            <FormControl>
                              <Input placeholder='Nhập tiêu đề' {...field} />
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

                    <FormField
                      control={form.control}
                      name='description'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mô tả ngắn</FormLabel>
                          <FormControl>
                            <div>
                              <Textarea rows={3} {...field} />
                            </div>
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
                            <div>
                              <TextEditor
                                value={field.value}
                                onChange={field.onChange}
                              />
                            </div>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Card>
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
                                  <Input
                                    placeholder='Nhập tiêu đề'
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
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
              <div className='w-[400px]'>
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
                              <div>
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
                              </div>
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
                            <FormLabel>Số lượt xem</FormLabel>
                            <FormControl>
                              <div>
                                <NumericFormat
                                  value={field.value}
                                  customInput={Input}
                                  thousandSeparator
                                  onChange={field.onChange}
                                />
                              </div>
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
                              <div>
                                <NumericFormat
                                  value={field.value}
                                  customInput={Input}
                                  thousandSeparator
                                  onChange={field.onChange}
                                />
                              </div>
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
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
                <Card className='mb-5'>
                  <CardContent>
                    <FormField
                      control={form.control}
                      name='parent'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Danh mục</FormLabel>
                          <FormControl>
                            <GalleryCategorySingleSelect
                              value={field.value}
                              onChange={field.onChange}
                              locale={locale}
                              exceptDocumentId={
                                galleryCategoryDetail?.documentId
                              }
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>

                <Card>
                  <CardContent>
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
                  </CardContent>
                </Card>
              </div>
            </div>
          </form>
        </Form>
      </div>
    </Main>
  )
}

export default CreateGalleryCategoryCategoryScreen
