import { Command } from 'lucide-react'

export function TeamSwitcher() {
  return (
    <div className='data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground inline-flex w-full items-center justify-between gap-2'>
      <div className='bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center rounded-lg'>
        <Command className='size-4' />
      </div>
      <div className='grid flex-1 text-left text-sm leading-tight'>
        <span className='truncate font-semibold'>Hồng Lam</span>
        <span className='truncate text-xs'>Quản lý website</span>
      </div>
    </div>
  )
}
