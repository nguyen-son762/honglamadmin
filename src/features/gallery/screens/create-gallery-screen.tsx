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
import GalleryCategorySelect from '@/features/gallery/components/gallery-category-select'
import GalleryGroupSelect from '@/features/gallery/components/gallery-group-select'
import {
  useCreateEnGallery,
  useCreateGallery,
  useGalleryDetail,
  useUpdateGallery,
} from '@/features/gallery/hooks/use-gallery'
import { GalleryCategoryDef } from '@/features/gallery/types/gallery-category.type'
import { GalleryGroupDef } from '@/features/gallery/types/gallery-group.type'
import {
  CreateGalleryReq,
  GalleryDef,
} from '@/features/gallery/types/gallery.type'
import { GALLERY_DEFAULT_VALUE, gallerySchema } from '../schema/schema'

type Props = {
  galleryId?: string
  locale: LocaleDef
  mode: 'create' | 'update'
}

const CreateGalleryScreen: FC<Props> = ({ galleryId, locale, mode }) => {
  const {
    data: galleryDetail,
    isPending: isPendingDetail,
    error,
  } = useGalleryDetail(galleryId)
  const [oldGalleryDetail, setOldGalleryDetail] = useState<GalleryDef>()
  const [isExistSlug, setIsExistSlug] = useState(false)
  const { mutateAsync: checkSlugMutation, isPending: isPendingCheckSlug } =
    useCheckSlug()
  const { mutateAsync, isPending } = useCreateGallery()
  const { mutateAsync: updateGalleryAsync, isPending: isPendingUpdate } =
    useUpdateGallery()
  const {
    mutateAsync: mutateCreateEnGallery,
    isPending: isPendingCreateEnGallery,
  } = useCreateEnGallery()
  const navigate = useNavigate()
  const form = useForm<z.infer<typeof gallerySchema>>({
    resolver: zodResolver(gallerySchema),
    defaultValues: GALLERY_DEFAULT_VALUE,
  })

  async function onSubmit(data: z.infer<typeof gallerySchema>) {
    if (isExistSlug) return
    const category = get(data, 'categories') as GalleryCategoryDef
    const groups = get(data, 'groups') as unknown as GalleryGroupDef[]
    const req: CreateGalleryReq = {
      ...data,
      thumbnail: data.thumbnail?.id,
      totalView: data.totalView || undefined,
      categories: category
        ? category.parent
          ? [category?.parent?.documentId, category?.documentId]
          : [category?.documentId]
        : [],
      groups: groups?.map((item) => item.documentId),
      orderNumber: data.orderNumber ? Number(data.orderNumber) : 0,
      seo: {
        title: data.seo?.title || '',
        description: data.seo?.description || '',
        thumbnail: data.seo?.thumbnail?.id,
        keyword: data.seo?.keyword || '',
      },
    }
    switch (locale) {
      case 'vi':
        if (mode === 'update' && galleryDetail) {
          await updateGalleryAsync({
            id: galleryDetail?.documentId,
            data: {
              ...req,
            },
          })
        }
        if (mode === 'create') {
          await mutateAsync(req)
          form.reset(GALLERY_DEFAULT_VALUE)
        }
        navigate({
          to: '/gallery',
        })
        break
      case 'en':
        if (galleryDetail) {
          await mutateCreateEnGallery({
            id: galleryDetail?.documentId,
            data: req,
          })
          navigate({
            to: '/gallery',
          })
        }
        break
      default:
        break
    }
  }
  const checkSlug = () => {
    const slug = form.getValues('slug')
    if (mode === 'update' && oldGalleryDetail?.slug === slug) {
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
    if (mode === 'update' && galleryDetail) {
      const gallery =
        locale === 'vi' ? galleryDetail : galleryDetail.localizations[0]
      form.reset({
        ...gallery,
        categories:
          gallery?.categories?.length === 2
            ? gallery?.categories?.[1]
            : gallery?.categories?.[0],
      })
      setOldGalleryDetail(gallery)
    }
  }, [galleryDetail, locale])

  if (error && galleryId) {
    return null
  }

  if (isPendingDetail && galleryId) {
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
                        ? 'Cập nhật thư viện ảnh'
                        : 'Thêm mới thư viện ảnh'}
                    </h3>
                    <LanguageSymbol value={locale} />
                  </div>
                  <div className='flex justify-end gap-3'>
                    <Button
                      variant='outline'
                      type='button'
                      onClick={() => {
                        navigate({
                          to: '/gallery',
                        })
                      }}
                    >
                      Trở về
                    </Button>
                    <Button
                      type='submit'
                      loading={
                        isPending || isPendingUpdate || isPendingCreateEnGallery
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
                      name='categories'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Danh mục</FormLabel>
                          <FormControl>
                            <GalleryCategorySelect
                              value={field.value}
                              onChange={field.onChange}
                              locale={locale}
                              isGetAll={true}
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
                            <GalleryGroupSelect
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

export default CreateGalleryScreen
