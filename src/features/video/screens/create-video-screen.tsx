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
import VideoCategorySelect from '@/features/video/components/video-category-select'
import VideoGroupSelect from '@/features/video/components/video-group-select'
import {
  useCreateEnVideo,
  useCreateVideo,
  useUpdateVideo,
  useVideoDetail,
} from '@/features/video/hooks/use-video'
import { VideoCategoryDef } from '@/features/video/types/video-category.type'
import { VideoGroupDef } from '@/features/video/types/video-group.type'
import { CreateVideoReq, VideoDef } from '@/features/video/types/video.type'
import { VIDEO_DEFAULT_VALUE, videoSchema } from '../schema/schema'

type Props = {
  videoId?: string
  locale: LocaleDef
  mode: 'create' | 'update'
}

const CreateVideoScreen: FC<Props> = ({ videoId, locale, mode }) => {
  const {
    data: videoDetail,
    isPending: isPendingDetail,
    error,
  } = useVideoDetail(videoId)
  const [oldVideoDetail, setOldVideoDetail] = useState<VideoDef>()
  const [isExistSlug, setIsExistSlug] = useState(false)
  const { mutateAsync: checkSlugMutation, isPending: isPendingCheckSlug } =
    useCheckSlug()
  const { mutateAsync, isPending } = useCreateVideo()
  const { mutateAsync: updateVideoAsync, isPending: isPendingUpdate } =
    useUpdateVideo()
  const {
    mutateAsync: mutateCreateEnVideo,
    isPending: isPendingCreateEnVideo,
  } = useCreateEnVideo()
  const navigate = useNavigate()
  const form = useForm<z.infer<typeof videoSchema>>({
    resolver: zodResolver(videoSchema),
    defaultValues: VIDEO_DEFAULT_VALUE,
  })

  async function onSubmit(data: z.infer<typeof videoSchema>) {
    if (isExistSlug) return
    const category = get(data, 'categories') as VideoCategoryDef
    const groups = get(data, 'groups') as unknown as VideoGroupDef[]
    const req: CreateVideoReq = {
      ...data,
      thumbnail: data.thumbnail?.id,
      totalView: data.totalView || undefined,
      categories: category
        ? category.parent
          ? [category?.parent?.documentId, category?.documentId]
          : [category?.documentId]
        : [],
      groups: groups.map((item) => item.documentId),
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
        if (mode === 'update' && videoDetail) {
          await updateVideoAsync({
            id: videoDetail?.documentId,
            data: {
              ...req,
            },
          })
        }
        if (mode === 'create') {
          await mutateAsync(req)
          form.reset(VIDEO_DEFAULT_VALUE)
        }
        navigate({
          to: '/video',
        })
        break
      case 'en':
        if (videoDetail) {
          await mutateCreateEnVideo({
            id: videoDetail?.documentId,
            data: req,
          })
          navigate({
            to: '/video',
          })
        }
        break
      default:
        break
    }
  }
  const checkSlug = () => {
    const slug = form.getValues('slug')
    if (mode === 'update' && oldVideoDetail?.slug === slug) {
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
    if (mode === 'update' && videoDetail) {
      const video = locale === 'vi' ? videoDetail : videoDetail.localizations[0]
      form.reset({
        ...video,
        categories:
          video.categories.length === 2
            ? video.categories?.[1]
            : video.categories?.[0],
      })
      setOldVideoDetail(video)
    }
  }, [videoDetail, locale])

  if (error && videoId) {
    return null
  }

  if (isPendingDetail && videoId) {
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
                      {mode === 'update' ? 'Cập nhật video' : 'Thêm mới video'}
                    </h3>
                    <LanguageSymbol value={locale} />
                  </div>
                  <div className='flex justify-end gap-3'>
                    <Button
                      variant='outline'
                      type='button'
                      onClick={() => {
                        navigate({
                          to: '/video',
                        })
                      }}
                    >
                      Trở về
                    </Button>
                    <Button
                      type='submit'
                      loading={
                        isPending || isPendingUpdate || isPendingCreateEnVideo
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
                      name='url'
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Đường dẫn</FormLabel>
                          <FormControl>
                            <Input {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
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
                            <VideoCategorySelect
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
                            <VideoGroupSelect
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

export default CreateVideoScreen
