import { FC, ReactNode } from 'react'
import { Link } from '@tanstack/react-router'
import { IconArrowLeft } from '@tabler/icons-react'

type Props = {
  children: ReactNode
}

const DetailLayout: FC<Props> = ({ children }) => {
  return (
    <div>
      <Link
        to='..'
        className='flex w-fit cursor-pointer items-center gap-1 text-sm text-blue-600'
      >
        <IconArrowLeft className='size-5' />
        <span>Trở lại</span>
      </Link>
      <div className='mt-2'>{children}</div>
    </div>
  )
}

export default DetailLayout
