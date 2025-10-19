import { memo } from 'react'
import { Loader2 } from 'lucide-react'

const CustomLoading = () => {
  return (
    <div className='flex justify-center py-2'>
      <Loader2 className='text-primary h-6 w-6 animate-spin' />
    </div>
  )
}

export default memo(CustomLoading)
