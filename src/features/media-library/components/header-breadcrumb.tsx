import { FC, Fragment, useMemo } from 'react'
import { Link } from '@tanstack/react-router'
import { cn } from '@/lib/utils'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { useGetFolderDetail } from '@/features/media-library/hooks/use-folder-query'
import { FolderDef } from '@/features/media-library/types/folder.type'

function generateBreadcrumbTrail(
  doc: FolderDef
): { id: number; name: string; path: string }[] {
  const trail: { name: string; path: string; id: number }[] = []

  let current: FolderDef | null | undefined = doc
  while (current) {
    trail.unshift({
      id: current.id,
      name: current.name,
      path: current.path ?? '#', // fallback
    })
    current = current.parent
  }

  return trail
}

type Props = {
  folder?: number
  type: 'screen' | 'dialog'
  onChange?: (item: { id: number; name: string; path: string }) => void
  onReset?: () => void
}

const HeaderBreadcrumb: FC<Props> = ({ folder, type, onChange, onReset }) => {
  const { data } = useGetFolderDetail(folder)
  const breadcrumbTrail = useMemo(() => {
    if (data) {
      return generateBreadcrumbTrail(data?.data)
    }
    return []
  }, [data])

  return (
    <Breadcrumb className='mb-6'>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            {type === 'screen' ? (
              <Link to='.'>Thư viện</Link>
            ) : (
              <div
                className='cursor-pointer'
                onClick={() => {
                  onReset && onReset()
                }}
              >
                Thư viện
              </div>
            )}
          </BreadcrumbLink>
        </BreadcrumbItem>
        {breadcrumbTrail.map((item) => {
          return (
            <Fragment key={item.id}>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  {type === 'screen' ? (
                    <Link
                      to='.'
                      search={{
                        folder: item.id,
                        folderPath: item.path,
                      }}
                      disabled={item.id === folder}
                      className={item.id === folder ? 'text-black' : ''}
                    >
                      {item.name}
                    </Link>
                  ) : (
                    <div
                      className={cn(
                        item.id === folder ? 'text-black' : '',
                        'cursor-pointer'
                      )}
                      onClick={() => {
                        if (item.id === folder) {
                          return
                        }
                        onChange && onChange(item)
                      }}
                    >
                      {item.name}
                    </div>
                  )}
                </BreadcrumbLink>
              </BreadcrumbItem>
            </Fragment>
          )
        })}
      </BreadcrumbList>
    </Breadcrumb>
  )
}

export default HeaderBreadcrumb
