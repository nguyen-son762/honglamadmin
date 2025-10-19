import { useEffect, useState } from 'react'
import { z } from 'zod'
import { UseFormReturn } from 'react-hook-form'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Plus, Trash2 } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form'
import { TableCell, TableRow } from '@/components/ui/table'
import SelectImageBox from '@/components/shared/select-image-box'
import { FileDef } from '@/features/media-library/types/file.type'
import ProductVariantSelect from '@/features/product/components/product-variant-select'
import { useUpdateProductVariant } from '@/features/product/hooks/use-product-variant'
import { productSchema } from '../schema/schema'

export default function VariantItem({
  form,
  index,
  remove,
  simple = false,
}: {
  form: UseFormReturn<z.infer<typeof productSchema>>
  index: number
  simple?: boolean
  remove: (index: number) => void
}) {
  const { mutateAsync } = useUpdateProductVariant()
  const [file, setFile] = useState<FileDef | any>(
    form.getValues(`productVariants.${index}.thumbnail`)
  )
  const [count, setCount] = useState(1)
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: index })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }
  useEffect(() => {
    if (file) {
      mutateAsync({
        id: form.getValues(`productVariants.${index}.detail.documentId`),
        data: {
          thumbnail: file.id,
        },
      })
    }
  }, [file])

  return (
    <>
      <TableRow
        ref={setNodeRef}
        style={style}
        className={isDragging ? 'opacity-50' : ''}
      >
        {!simple && (
          <>
            {' '}
            <TableCell>
              <Button
                variant='ghost'
                size='sm'
                className='cursor-grab p-1 active:cursor-grabbing'
                {...attributes}
                {...listeners}
              >
                <GripVertical className='h-4 w-4' />
              </Button>
            </TableCell>
            <TableCell className='text-center'>{index + 1}</TableCell>
          </>
        )}
        <TableCell>
          <FormField
            control={form.control}
            name={`productVariants.${index}.detail`}
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <ProductVariantSelect
                    productId={form.getValues('id')}
                    value={field.value as any}
                    onChange={(val) => {
                      field.onChange(val)
                      form.setValue(`productVariants.${index}`, {
                        ...val,
                        detail: val || '',
                      } as any)
                      setCount(count + 1)
                    }}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </TableCell>
        <TableCell>
          <p className='text-wrap'>
            {form.getValues(`productVariants.${index}.name`)}
          </p>
        </TableCell>
        <TableCell>
          {form.getValues(`productVariants.${index}.variant`)}
        </TableCell>

        <TableCell>
          {formatCurrency(form.getValues(`productVariants.${index}.weight`))}
        </TableCell>

        <TableCell>
          {formatCurrency(form.getValues(`productVariants.${index}.price`))}
        </TableCell>

        <TableCell>
          {formatCurrency(
            form.getValues(`productVariants.${index}.priceMarket`)
          )}
        </TableCell>

        <TableCell>
          <SelectImageBox
            className='h-20 w-20 border-none'
            value={file}
            onChange={setFile}
          >
            <Button variant='outline' size='sm'>
              <Plus />
            </Button>
          </SelectImageBox>
        </TableCell>
        <TableCell className='text-center'>
          <Button
            variant='outline'
            size='icon'
            onClick={() => {
              if (form.getValues('productVariants').length === 1) return
              remove(index)
            }}
            disabled={form.getValues('productVariants').length === 1}
          >
            <Trash2 />
          </Button>
        </TableCell>
      </TableRow>
    </>
  )
}
