import { FC } from 'react'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  className?: string
}

const Loading: FC<Props> = ({ className }) => {
  return (
    <Loader2 className={cn('text-primary size-4 animate-spin', className)} />
  )
}

export default Loading
