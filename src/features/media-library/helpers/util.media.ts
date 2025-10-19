import { FileDef } from '@/features/media-library/types/file.type'

export const isFileDef = (file: File | FileDef): file is FileDef => {
  return (file as FileDef).documentId !== undefined
}
