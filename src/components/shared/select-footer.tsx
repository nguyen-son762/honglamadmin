import { FC } from 'react'
import { PopoverClose } from '@radix-ui/react-popover'
import { Button } from '@/components/ui/button'

type Props = {
  onReset: () => void
  onSubmit: () => void
}

const SelectFooter: FC<Props> = ({ onReset, onSubmit }) => {
  return (
    <div className='border-border-base flex items-center justify-between gap-3 border-t px-3 py-2'>
      <div className='flex-1'>
        <Button
          variant='outline'
          className='h-8 w-full font-normal'
          onClick={onReset}
          type='button'
        >
          Đặt lại
        </Button>
      </div>
      <PopoverClose className='flex-1'>
        <Button
          variant='default'
          className='h-8 w-full font-normal'
          type='button'
          onClick={onSubmit}
        >
          Xác nhận
        </Button>
      </PopoverClose>
    </div>
  )
}

export default SelectFooter
