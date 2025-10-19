'use client'

import * as React from 'react'
import { Check, ChevronsUpDown } from 'lucide-react'
import QueryString from 'qs'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { useThongTinSanPham } from '../hooks/use-thong-tin-san-pham'

export function ProductVariantSku({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) {
  const [open, setOpen] = React.useState(false)
  const [frameworks, setFrameworks] = React.useState<any[]>([])
  const [search, setSearch] = React.useState('')
  const [debouncedSearch, setDebouncedSearch] = React.useState('')
  const query = QueryString.stringify({
    filters: {
      ten_san_pham: {
        $containsi: debouncedSearch,
      },
    },
    sort: {
      createdAt: 'desc',
    },
    populate: '*',
    pagination: {
      page: 1,
      pageSize: 100,
    },
  })

  const { data: thongTinSanPham } = useThongTinSanPham(query)

  const getProductVariantSKU = async () => {
    if (!thongTinSanPham || !Array.isArray(thongTinSanPham)) {
      return
    }

    const mappedData = thongTinSanPham.map((item) => {
      return {
        value: item.sku,
        label: item.ten_san_pham,
        sku: item.sku,
      }
    })
    setFrameworks(mappedData || [])
  }

  // Debounce search input
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 300)

    return () => clearTimeout(timer)
  }, [search])

  React.useEffect(() => {
    getProductVariantSKU()
  }, [thongTinSanPham])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant='outline'
          role='combobox'
          aria-expanded={open}
          className='justify-between'
        >
          {value
            ? frameworks.find((framework) => framework.sku === value)?.label
            : 'Chọn mã SKU'}
          <ChevronsUpDown className='opacity-50' />
        </Button>
      </PopoverTrigger>
      <PopoverContent className='w-[200px] p-0'>
        <Command>
          <CommandInput
            placeholder='Tìm kiếm...'
            className='h-9'
            value={search}
            onValueChange={setSearch}
          />
          <CommandList>
            <CommandEmpty>Không có dữ liệu</CommandEmpty>
            <CommandGroup>
              {frameworks.length > 0 ? (
                frameworks.map((framework) => {
                  return (
                    <CommandItem
                      key={framework.value}
                      value={framework.value}
                      onSelect={(currentValue) => {
                        const sku = frameworks.find(
                          (framework) => framework.value === currentValue
                        )?.sku
                        onChange(sku)
                        setOpen(false)
                      }}
                    >
                      {framework.label}
                      <Check
                        className={cn(
                          'ml-auto',
                          value === framework.value
                            ? 'opacity-100'
                            : 'opacity-0'
                        )}
                      />
                    </CommandItem>
                  )
                })
              ) : (
                <div>No frameworks data</div>
              )}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
