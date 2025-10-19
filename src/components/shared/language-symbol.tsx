import { FC } from 'react'
import { LocaleDef } from '@/types/app.type'
import English from '@/assets/images/english.png'
import Vietnam from '@/assets/images/vietnam.png'
import { Button } from '@/components/ui/button'

type Props = {
  value: LocaleDef
}

const LanguageSymbol: FC<Props> = ({ value }) => {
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

export default LanguageSymbol
