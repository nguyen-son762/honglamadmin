import { FC, useEffect } from 'react'
import { z } from 'zod'
import { format } from 'date-fns'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useNavigate } from '@tanstack/react-router'
import { LocaleDef } from '@/types/app.type'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
// import cities from '@/assets/region/cities.json'
// import wards from '@/assets/region/wards.json'
import { Main } from '@/components/layout/main'
import AddressAutocomplete from '@/components/shared/address-autocomplete'
import CustomLoading from '@/components/shared/custom-loading'
import { TimePicker } from '@/components/shared/datetime-picker'
import LanguageSymbol from '@/components/shared/language-symbol'
import SelectImageBox from '@/components/shared/select-image-box'
import Map from '../components/map'
import {
  useCreateEnStore,
  useCreateStore,
  useStoreDetail,
  useUpdateStore,
} from '../hooks/use-store'
import { STORE_DEFAULT_VALUE, storeSchema } from '../schema'
import { CreateStoreReq } from '../types/stores.type'

type Props = {
  storeId?: string
  locale: LocaleDef
  mode: 'create' | 'update'
}

function convertTime(timeString: string) {
  const [hours, minutes] = timeString.split(':').map(Number)
  const initialDate = new Date()
  initialDate.setHours(hours, minutes, 0, 0)
  return initialDate
}

const CreateStore: FC<Props> = ({ storeId, locale, mode }) => {
  const navigate = useNavigate()

  const {
    data: storeDetail,
    isPending: isPendingDetail,
    error,
  } = useStoreDetail(storeId)

  const { mutateAsync, isPending } = useCreateStore()
  const { mutateAsync: updateStoreAsync, isPending: isPendingUpdate } =
    useUpdateStore()

  const {
    mutateAsync: mutateCreateEnStore,
    isPending: isPendingCreateEnStore,
  } = useCreateEnStore()
  const form = useForm<z.infer<typeof storeSchema>>({
    resolver: zodResolver(storeSchema),
    defaultValues: STORE_DEFAULT_VALUE,
    mode: 'onChange',
  })

  const handleSubmit = async () => {
    const isFormValid = await form.trigger()
    if (!isFormValid) {
      return
    }

    const data = form.getValues()
    const req: CreateStoreReq = {
      name: data.name,
      phoneNumber: data.phoneNumber,
      timeOpen: data.timeOpen,
      timeClose: data.timeClose,
      Latitude: data.map?.lat.toString(),
      Longitude: data.map?.lng.toString(),
      address: data.address,
      // city: data.city,
      // ward: data.ward,
      thumbnail: data.thumbnail?.id,
      seo: {
        title: data.seo?.title || '',
        description: data.seo?.description || '',
        thumbnail: data.seo?.thumbnail?.id,
        keyword: data.seo?.keyword || '',
      },
      publicTime: data.publicTime,
      isPublic: data.isPublic,
    }
    switch (locale) {
      case 'vi':
        if (mode === 'update' && storeDetail) {
          await updateStoreAsync({
            id: storeDetail?.documentId,
            data: req,
          })
        }
        if (mode === 'create') {
          await mutateAsync(req)
          form.reset(STORE_DEFAULT_VALUE)
        }
        navigate({
          to: '/store',
        })
        break
      case 'en':
        if (storeDetail) {
          await mutateCreateEnStore({
            id: storeDetail?.documentId,
            data: req,
          })
          navigate({
            to: '/store',
          })
        }
        break
      default:
        break
    }
  }

  useEffect(() => {
    if (mode === 'update' && storeDetail) {
      const store = locale === 'vi' ? storeDetail : storeDetail.localizations[0]
      form.reset({
        name: store.name,
        phoneNumber: store.phoneNumber,
        timeOpen: store.timeOpen,
        timeClose: store.timeClose,
        // city: store.city ? store.city : '',
        // ward: store.ward,
        address: store.address,
        map:
          store.latitude && store.longitude
            ? { lat: +store.latitude, lng: +store.longitude }
            : undefined,
        thumbnail: store.thumbnail,
        seo: store.seo,
        publicTime: store.publicTime,
        isPublic: store.isPublic,
      })
      return
    }
    if (mode === 'create') {
      form.reset({
        ...STORE_DEFAULT_VALUE,
        publicTime: STORE_DEFAULT_VALUE.publicTime,
      })
    }
  }, [storeDetail, locale, form, mode])

  // const selectProvince = form.watch('city')
  // const currentCity = cities.find((item) => item.name === selectProvince)

  // const districtData = wards.filter(
  //   (item) => item.province_code === currentCity?.code
  // )

  if (error && storeId) {
    return null
  }

  if (isPendingDetail && storeId) {
    return (
      <div className='mt-20'>
        <CustomLoading />
      </div>
    )
  }

  return (
    <Main>
      <div className='max-w-7xl'>
        <Form {...form}>
          <div className='inline-flex w-full gap-5'>
            <div className='flex-1'>
              <div className='flex items-center justify-between'>
                <div className='flex items-center gap-4'>
                  <h3>
                    {mode === 'update'
                      ? 'Cập nhật cửa hàng'
                      : 'Thêm mới cửa hàng'}
                  </h3>
                  <LanguageSymbol value={locale} />
                </div>
                <div className='flex justify-end gap-3'>
                  <Button
                    variant='outline'
                    type='button'
                    onClick={() => {
                      navigate({
                        to: '/store',
                      })
                    }}
                  >
                    Trở về
                  </Button>
                  <Button
                    loading={
                      isPending || isPendingUpdate || isPendingCreateEnStore
                    }
                    onClick={handleSubmit}
                  >
                    Xác nhận
                  </Button>
                </div>
              </div>
            </div>
          </div>
          <div className='mt-5 flex gap-5'>
            <div className='flex-1'>
              <div className='mb-5 grid grid-cols-2 gap-3'>
                <FormField
                  control={form.control}
                  name='name'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Tên cửa hàng</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />{' '}
                <FormField
                  control={form.control}
                  name='phoneNumber'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Số điện thoại</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className='my-5 grid grid-cols-2 gap-3'>
                <FormField
                  control={form.control}
                  name='timeOpen'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Giờ mở cửa {field.value}</FormLabel>
                      <FormControl>
                        <TimePicker
                          value={
                            field.value ? convertTime(field.value) : new Date()
                          }
                          onChange={(value) => {
                            const formatValue = format(new Date(value), 'HH:mm')
                            field.onChange(formatValue)
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name='timeClose'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Giờ đóng cửa</FormLabel>
                      <FormControl>
                        <TimePicker
                          value={
                            field.value ? convertTime(field.value) : new Date()
                          }
                          onChange={(value) => {
                            const formatValue = format(new Date(value), 'HH:mm')
                            field.onChange(formatValue)
                          }}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name='address'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Địa chỉ</FormLabel>
                      <FormControl>
                        <AddressAutocomplete
                          value={field.value || ''}
                          onChange={field.onChange}
                          onLocationSelect={(lat, lng, address) => {
                            // Cập nhật địa chỉ
                            field.onChange(address)
                            // Cập nhật vị trí trên bản đồ
                            form.setValue('map', { lat, lng })
                          }}
                          placeholder='Nhập địa chỉ để tìm kiếm...'
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div />
                <FormField
                  control={form.control}
                  name='map'
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Ghim địa điểm trên bản đồ</FormLabel>
                      <FormControl>
                        <Map
                          value={field.value}
                          onValueChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <div>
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
                </div>
              </div>
            </div>

            {/* <div className='w-[400px]'>
              <Card className='mb-5'>
                <CardContent className='space-y-4'>
                  <FormField
                    control={form.control}
                    name='city'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tỉnh/thành phố</FormLabel>
                        <FormControl>
                          <Select
                            value={field.value.toString()}
                            onValueChange={field.onChange}
                          >
                            <SelectTrigger className='w-full'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                {cities?.map((item) => (
                                  <SelectItem key={item.name} value={item.name}>
                                    {item.name}
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='ward'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phường/xã</FormLabel>
                        <FormControl>
                          <Select
                            disabled={!selectProvince}
                            value={field.value}
                            onValueChange={field.onChange}
                          >
                            <SelectTrigger className='w-full'>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              {districtData?.map((item) => (
                                <SelectItem key={item.name} value={item.name}>
                                  {item.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </FormControl>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='address'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Địa chỉ</FormLabel>
                        <FormControl>
                          <AddressAutocomplete
                            value={field.value || ''}
                            onChange={field.onChange}
                            onLocationSelect={(lat, lng, address) => {
                              // Cập nhật địa chỉ
                              field.onChange(address)
                              // Cập nhật vị trí trên bản đồ
                              form.setValue('map', { lat, lng })
                            }}
                            placeholder='Nhập địa chỉ để tìm kiếm...'
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name='map'
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Ghim địa điểm trên bản đồ</FormLabel>
                        <FormControl>
                          <Map
                            value={field.value}
                            onValueChange={field.onChange}
                          />
                        </FormControl>
                      </FormItem>
                    )}
                  />
                </CardContent>
              </Card>
            </div> */}
          </div>
        </Form>
      </div>
    </Main>
  )
}

export default CreateStore
