import { z } from 'zod'
import { createFileRoute, stripSearchParams } from '@tanstack/react-router'
import { zodValidator } from '@tanstack/zod-adapter'
import { PAGE_DEFAULT, PER_PAGE_DEFAULT } from '@/constants/app.constant'
import MediaLibraryScreen from '@/features/media-library/screens/media-library-screen'

const defaultValues = {
  page: PAGE_DEFAULT,
  pageSize: PER_PAGE_DEFAULT,
  sort: 'createdAt:DESC',
  folderPath: '/',
  folder: null,
}

const searchSchema = z.object({
  page: z.number().default(defaultValues.page),
  pageSize: z.number().default(defaultValues.pageSize),
  sort: z.string().default(defaultValues.sort),
  folderPath: z.string().default(defaultValues.folderPath),
  folder: z.number().nullable().default(defaultValues.folder),
})

export const Route = createFileRoute('/_authenticated/media-library/')({
  component: RouteComponent,
  validateSearch: zodValidator(searchSchema),
  search: {
    // strip default values
    middlewares: [stripSearchParams(defaultValues)],
  },
})

function RouteComponent() {
  return <MediaLibraryScreen />
}
