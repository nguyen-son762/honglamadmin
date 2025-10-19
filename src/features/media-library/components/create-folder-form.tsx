import { FC, useEffect, useMemo } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { findFolder, flattenTree } from '@/utils/file'
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import FolderTreeItem from '@/features/media-library/components/folder-tree-item'
import {
  CREATE_FOLDER_DEFAULT_VALUES,
  createFolderSchema,
} from '@/features/media-library/helpers/schema'
import {
  useCreateFolder,
  useGetFolderStructure,
  useUpdateFolder,
} from '@/features/media-library/hooks/use-folder-query'
import { FolderDef } from '@/features/media-library/types/folder.type'

type Props = {
  open: boolean
  onClose: () => void
  folder: number | null
  folderSelection?: FolderDef
}

const ROOT_VALUE = {
  id: 0,
  name: 'Thư viện',
}

const CreateFolderForm: FC<Props> = ({
  open,
  folder,
  onClose,
  folderSelection,
}) => {
  const form = useForm({
    resolver: zodResolver(createFolderSchema),
    defaultValues: CREATE_FOLDER_DEFAULT_VALUES,
  })
  const { mutateAsync, isPending } = useCreateFolder()
  const { mutateAsync: mutateAsyncUpdate, isPending: isPendingUpdate } =
    useUpdateFolder()
  const { data } = useGetFolderStructure()
  const parentPath = useMemo(() => {
    const dataTree = flattenTree(data?.data || [])
    return (
      dataTree.find((item) => item.id === form.getValues('parent')?.id)
        ?.parentPath || ''
    )
  }, [data?.data, form.watch('parent')])
  const handleSubmit = async (data: z.infer<typeof createFolderSchema>) => {
    if (folderSelection) {
      await mutateAsyncUpdate({
        id: folderSelection.id,
        data: {
          name: data.name,
          parent: data.parent?.id || null,
        },
      })
    } else {
      await mutateAsync({
        name: data.name,
        parent: data.parent?.id || null,
      })
    }
    form.reset()
    onClose()
  }
  useEffect(() => {
    if (open) {
      if (folderSelection) {
        form.setValue('name', folderSelection.name)
      } else {
        form.setValue('name', '')
      }
      form.setValue(
        'parent',
        findFolder(data?.data || [], folder) || ROOT_VALUE
      )
    }
  }, [open, data, folder, folderSelection])

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>
            {folderSelection ? 'Cập nhật thư mục' : 'Tạo thư mục mới'}
          </AlertDialogTitle>
        </AlertDialogHeader>
        <div>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className='space-y-2'
            >
              <FormField
                control={form.control}
                name='name'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tên</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder='Nhập tên thư mục' />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='parent'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vị trí</FormLabel>
                    <FormControl>
                      <DropdownMenu>
                        <DropdownMenuTrigger className='w-full rounded-md border px-2 py-1.5 shadow-xs'>
                          {field.value?.id ? (
                            <p className='text-left text-sm'>
                              {field.value.name}
                            </p>
                          ) : (
                            <div className='w-full text-left text-sm text-gray-600'>
                              Thư viện
                            </div>
                          )}
                        </DropdownMenuTrigger>
                        <DropdownMenuContent
                          align='end'
                          className='dropdown-content-width-full'
                        >
                          <DropdownMenuItem
                            className={
                              field.value?.id === ROOT_VALUE.id
                                ? 'bg-muted'
                                : ''
                            }
                            onClick={() => {
                              form.setValue('parent', ROOT_VALUE)
                            }}
                          >
                            Thư viện
                          </DropdownMenuItem>
                          <div className='pl-4'>
                            {data?.data.map((node) => (
                              <FolderTreeItem
                                key={node.id}
                                node={node}
                                parentPath={parentPath}
                              />
                            ))}
                          </div>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <AlertDialogFooter>
                <AlertDialogCancel>Huỷ bỏ</AlertDialogCancel>
                <Button loading={isPending || isPendingUpdate}>Xác nhận</Button>
              </AlertDialogFooter>
            </form>
          </Form>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}

export default CreateFolderForm
