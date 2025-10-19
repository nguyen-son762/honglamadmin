import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import English from '@/assets/images/english.png'
import Vietnam from '@/assets/images/vietnam.png'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type LanguageSelectProps = {
  value: string
  onChange: (value: LocaleDef) => void
  className?: string
  disabled?: boolean
  canChoose?: boolean
}

const LanguageSelect: FC<LanguageSelectProps> = ({
  value,
  className,
  disabled,
  canChoose = true,
  onChange,
}) => {
  if (!canChoose) {
    return value === 'vi' ? (
      <Button variant='outline' type='button' className='justify-start'>
        <img src={Vietnam} alt='English' className='inline h-5 w-5' />
        Tiếng Việt
      </Button>
    ) : (
      <Button variant='outline' type='button' className='justify-start'>
        <img src={English} alt='English' className='inline h-5 w-5' />
        English
      </Button>
    )
  }
  return (
    <div className={cn('w-[200px]', className)}>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger disabled={disabled} className='w-full'>
          <SelectValue placeholder='Chọn ngôn ngữ' />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value='vi'>
            <img src={Vietnam} alt='English' className='inline h-5 w-5' />
            Tiếng Việt
          </SelectItem>
          <SelectItem value='en'>
            <img src={English} alt='English' className='inline h-5 w-5' />
            English
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}

export default LanguageSelect
