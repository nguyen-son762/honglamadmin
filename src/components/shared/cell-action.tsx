import { IconEdit, IconTrash } from '@tabler/icons-react'

type Props = {
  onEdit?: () => void
  onRemove?: () => void
}

const CellAction = ({ onEdit, onRemove }: Props) => {
  return (
    <div className='flex items-center justify-center gap-3'>
      {onEdit && (
        <IconEdit className='cursor-pointer text-blue-500' onClick={onEdit} />
      )}
      {onRemove && (
        <IconTrash className='cursor-pointer text-red-600' onClick={onRemove} />
      )}
    </div>
  )
}

export default CellAction
