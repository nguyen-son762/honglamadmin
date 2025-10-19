import { useEffect, useState } from 'react'
import Cookies from 'js-cookie'
import { Outlet, useNavigate } from '@tanstack/react-router'
import { useAuthStore } from '@/stores/authStore'
import { cn } from '@/lib/utils'
import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/layout/app-sidebar'
import { Header } from '@/components/layout/header'
import SkipToMain from '@/components/skip-to-main'
import { ThemeSwitch } from '@/components/theme-switch'

interface Props {
  children?: React.ReactNode
}

export function AuthenticatedLayout({ children }: Props) {
  const navigate = useNavigate()
  const { auth } = useAuthStore()
  const defaultOpen = Cookies.get('sidebar_state') !== 'false'
  const [offset, setOffset] = useState(0)
  useEffect(() => {
    const content = document.getElementById('content')!
    const onScroll = () => {
      setOffset(content.scrollTop || content.scrollTop)
    }

    // Add scroll listener to the body
    content.addEventListener('scroll', onScroll, { passive: true })

    // Clean up the event listener on unmount
    return () => content.removeEventListener('scroll', onScroll)
  }, [])

  if (!auth?.jwt) {
    navigate({
      to: '/sign-in',
    })
    return null
  }

  return (
    <SidebarProvider defaultOpen={defaultOpen}>
      <SkipToMain />
      <AppSidebar />
      <div
        id='content'
        className={cn(
          'ml-auto w-full max-w-full',
          'peer-data-[state=collapsed]:w-[calc(100%-var(--sidebar-width-icon)-1rem)]',
          'peer-data-[state=expanded]:w-[calc(100%-var(--sidebar-width))]',
          'sm:transition-[width] sm:duration-200 sm:ease-linear',
          'flex h-svh flex-col',
          'group-data-[scroll-locked=1]/body:h-full',
          'has-[main.fixed-main]:group-data-[scroll-locked=1]/body:h-svh',
          'h-screen overflow-y-auto'
        )}
      >
        <Header className={offset > 10 ? 'shadow' : 'shadow-none'}>
          <h2 className='text-lg! font-medium!'>
            Trang quản trị nội dung website Honglam.vn
          </h2>
          <div className='ml-auto flex items-center space-x-4'>
            <ThemeSwitch />
            {/* <ProfileDropdown /> */}
          </div>
        </Header>
        {children ? children : <Outlet />}
      </div>
    </SidebarProvider>
  )
}
