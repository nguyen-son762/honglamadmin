import { useEffect, useState } from 'react'
import { z } from 'zod'
import { useFormContext } from 'react-hook-form'
import { IconChevronDown } from '@tabler/icons-react'
import { cn } from '@/lib/utils'
import { DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { createFolderSchema } from '@/features/media-library/helpers/schema'
import { FolderStructureDef } from '@/features/media-library/types/folder.type'

const FolderTreeItem = ({
  node,
  parentPath,
}: {
  node: FolderStructureDef
  parentPath: string
}) => {
  const form = useFormContext<z.infer<typeof createFolderSchema>>()
  const [expanded, setExpanded] = useState(parentPath.includes(`(${node.id})`))
  const hasChildren = node.children.length > 0
  useEffect(() => {
    const location = form.getValues('parent')
    if (location?.id === node.id) {
      setExpanded(true)
    }
  }, [])

  return (
    <div>
      <DropdownMenuItem
        className={cn(
          'flex w-full cursor-pointer items-center justify-between',
          node.id === form.getValues('parent')?.id && 'bg-muted'
        )}
        onClick={() => form.setValue('parent', node)}
      >
        <p className='line-clamp-1'>{node.name}</p>
        {hasChildren && (
          <div
            className='rounded p-1 hover:bg-gray-300'
            onClick={(e) => {
              setExpanded(!expanded)
              e.stopPropagation()
              e.preventDefault()
            }}
          >
            <IconChevronDown
              className={cn(expanded ? 'rotate-180' : '', 'transition-all')}
              size={20}
            />
          </div>
        )}
      </DropdownMenuItem>

      {expanded && hasChildren && (
        <div className='ml-4 border-l pl-1'>
          {node.children.map((child) => (
            <FolderTreeItem
              key={child.id}
              node={child}
              parentPath={parentPath}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default FolderTreeItem
