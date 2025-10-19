import {
  IconArticle,
  IconBasketDiscount,
  IconBrowserCheck,
  IconBuildingStore,
  IconChecklist,
  IconInfoSquareRounded,
  IconLayoutDashboard,
  IconLibraryPhoto,
  IconNotification,
  IconPackage,
  IconPalette,
  IconPhotoStar,
  IconSettings,
  IconStack,
  IconTool,
  IconUserCog,
  IconUsers,
} from '@tabler/icons-react'
import { AudioWaveform, Command, GalleryVerticalEnd } from 'lucide-react'
import { type SidebarData } from '../types'

export const sidebarData: SidebarData = {
  user: {
    name: 'admin',
    email: 'admin@gmail.com',
    avatar: '/avatars/shadcn.jpg',
  },
  teams: [
    {
      name: 'Hồng Lam',
      logo: Command,
      plan: 'Quản lý nội bộ',
    },
    {
      name: 'Acme Inc',
      logo: GalleryVerticalEnd,
      plan: 'Enterprise',
    },
    {
      name: 'Acme Corp.',
      logo: AudioWaveform,
      plan: 'Startup',
    },
  ],
  navGroups: [
    {
      title: 'Dashboard',
      items: [
        {
          title: 'Dashboard',
          url: '/',
          icon: IconLayoutDashboard,
        },
      ],
    },
    {
      title: 'Quản lý bán hàng',
      items: [
        {
          title: 'Đơn hàng',
          url: '/orders',
          icon: IconChecklist,
        },
        {
          title: 'Sản phẩm',
          icon: IconPackage,
          items: [
            {
              title: 'Danh sách sản phẩm',
              url: '/product',
            },

            {
              title: 'Thêm mới sản phẩm',
              url: '/product/create',
            },
            {
              title: 'Quản lý danh mục',
              url: '/product/category',
            },
            {
              title: 'Quản lý nhóm hiển thị',
              url: '/product/group',
            },
            {
              title: 'Quản lý biến thể',
              url: '/product/variant',
            },
          ],
        },
        {
          title: 'Mã Khuyến mại',
          url: '/voucher',
          icon: IconBasketDiscount,
        },
        {
          title: 'Cửa hàng',
          url: '/store',
          icon: IconBuildingStore,
        },
      ],
    },
    {
      title: 'Quản trị nội dung',
      items: [
        {
          title: 'Các bài chính sách',
          icon: IconStack,
          items: [
            {
              title: 'Quản lý danh mục',
              url: '/static',
            },
            {
              title: 'Thêm mới danh mục',
              url: '/static/create',
            },
          ],
        },
        {
          title: 'Tin tức',
          icon: IconArticle,
          items: [
            {
              title: 'Danh sách tin tức',
              url: '/post',
            },
            {
              title: 'Thêm mới tin tức',
              url: '/post/create',
            },
            {
              title: 'Quản lý danh mục',
              url: '/post/category',
            },
            {
              title: 'Quản lý nhóm hiển thị',
              url: '/post/group',
            },
          ],
        },
        {
          title: 'Câu hỏi thường gặp',
          icon: IconInfoSquareRounded,
          items: [
            {
              title: 'Danh sách FAQ',
              url: '/faq',
            },
            {
              title: 'Thêm mới FAQ',
              url: '/faq/create',
            },
            {
              title: 'Quản lý danh mục FAQ',
              url: '/faq/category',
            },
            {
              title: 'Quản lý nhóm hiển thị',
              url: '/faq/group',
            },
          ],
        },
        {
          title: 'Thư viện ảnh',
          icon: IconPhotoStar,
          items: [
            {
              title: 'Danh sách album',
              url: '/gallery',
            },
            {
              title: 'Thêm mới album',
              url: '/gallery/create',
            },
            {
              title: 'Quản lý danh mục',
              url: '/gallery/category',
            },
            {
              title: 'Quản lý nhóm hiển thị',
              url: '/gallery/group',
            },
          ],
        },
        {
          title: 'Video',
          icon: IconPhotoStar,
          items: [
            {
              title: 'Danh sách video',
              url: '/video',
            },
            {
              title: 'Thêm mới video',
              url: '/video/create',
            },
            {
              title: 'Quản lý danh mục',
              url: '/video/category',
            },
            {
              title: 'Quản lý nhóm hiển thị',
              url: '/video/group',
            },
          ],
        },

        {
          title: 'Thư viện hình ảnh',
          url: '/media-library',
          icon: IconLibraryPhoto,
        },
      ],
    },

    {
      title: 'Quản lý khách hàng',
      items: [
        {
          title: 'Khách hàng',
          url: '/users',
          icon: IconUsers,
        },
      ],
    },
    // {
    //   title: 'Quản lý sản phẩm',
    //   items: [
    //     {
    //       title: 'Khách hàng',
    //       url: '/users',
    //       icon: IconUsers,
    //     },
    //   ],
    // },
    {
      title: 'Other',
      items: [
        {
          title: 'Settings',
          icon: IconSettings,
          items: [
            {
              title: 'Profile',
              url: '/settings',
              icon: IconUserCog,
            },
            {
              title: 'Account',
              url: '/settings/account',
              icon: IconTool,
            },
            {
              title: 'Appearance',
              url: '/settings/appearance',
              icon: IconPalette,
            },
            {
              title: 'Notifications',
              url: '/settings/notifications',
              icon: IconNotification,
            },
            {
              title: 'Display',
              url: '/settings/display',
              icon: IconBrowserCheck,
            },
          ],
        },
      ],
    },
  ],
}
