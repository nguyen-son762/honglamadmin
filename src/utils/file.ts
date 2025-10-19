import { FileDef } from '@/features/media-library/types/file.type'
import { FolderStructureDef } from '@/features/media-library/types/folder.type'

export const formatByteSize = (bytes: number): string => {
  const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
  let size = Math.abs(bytes)
  let unitIndex = 0

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024
    unitIndex++
  }

  return `${size.toFixed(1)}${units[unitIndex]}`
}

export const getFileDimension = async (file: File): Promise<string> => {
  const dimension = await new Promise<string>((resolve) => {
    const img = new Image()
    img.onload = () => {
      resolve(`${img.width}x${img.height}`)
    }
    img.onerror = () => {
      resolve('')
    }
    img.src = URL.createObjectURL(file)
  })
  return dimension
}

export function renameFile(originalFile: File, newName: string): File {
  return new File([originalFile], newName, {
    type: originalFile.type,
    lastModified: originalFile.lastModified,
  })
}

export function getExtensionFromMimeType(mimeType: string): string {
  const mimeTypes: Record<string, string> = {
    // Images
    'image/x-icon': 'ico',
    'image/png': 'png',
    'image/jpeg': 'jpg',
    'image/gif': 'gif',
    'image/webp': 'webp',
    'image/svg+xml': 'svg',

    // Documents
    'application/pdf': 'pdf',
    'application/msword': 'doc',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
      'docx',
    'application/vnd.ms-excel': 'xls',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
    'application/vnd.ms-powerpoint': 'ppt',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation':
      'pptx',

    // Text
    'text/plain': 'txt',
    'text/html': 'html',
    'text/css': 'css',
    'application/javascript': 'js',
    'application/json': 'json',
    'text/csv': 'csv',

    // Compressed
    'application/zip': 'zip',
    'application/x-rar-compressed': 'rar',
    'application/gzip': 'gz',

    // Audio/Video
    'audio/mpeg': 'mp3',
    'audio/wav': 'wav',
    'video/mp4': 'mp4',
    'video/x-msvideo': 'avi',
    'video/x-matroska': 'mkv',

    // Executables and binaries
    'application/x-msdownload': 'exe', // Windows executable
    'application/x-msdos-program': 'exe', // MS-DOS program
    'application/x-bat': 'bat', // Windows batch file
    'application/x-sh': 'sh', // Unix shell script
    'application/x-csh': 'csh', // C shell script
    'application/octet-stream': 'bin', // Binary stream (general)

    // Fonts
    'font/woff': 'woff',
    'font/woff2': 'woff2',
    'application/font-ttf': 'ttf',
    'application/font-otf': 'otf',

    // Android / iOS
    'application/vnd.android.package-archive': 'apk',
    'application/x-ios-app': 'ipa',
  }

  return mimeTypes[mimeType] || ''
}

export const getFilePath = (file: FileDef) => {
  return file.url
}

export const findFolder = (
  folders: FolderStructureDef[],
  folderId: number | null
): FolderStructureDef | null => {
  if (!folderId) {
    return null
  }
  for (const folder of folders) {
    if (folder.id === folderId) {
      return folder
    }
    if (folder.children) {
      const foundFolder = findFolder(folder.children, folderId)
      if (foundFolder) {
        return foundFolder
      }
    }
  }
  return null
}

export const findParentFolder = (
  folders: FolderStructureDef[],
  folderId: number | null
): FolderStructureDef | null => {
  if (!folderId) {
    return null
  }
  for (const folder of folders) {
    if (folder.children) {
      for (const childFolder of folder.children) {
        if (childFolder.id === folderId) {
          return folder
        }
      }
      const foundFolder = findParentFolder(folder.children, folderId)
      if (foundFolder) {
        return foundFolder
      }
    }
  }
  return null
}

export function flattenTree(
  data: FolderStructureDef[],
  parentPath = ''
): (FolderStructureDef & { parentPath: string })[] {
  let result: (FolderStructureDef & { parentPath: string })[] = []

  for (const node of data) {
    const currentPath = parentPath
      ? `(${parentPath})(${node.id})`
      : `(${node.id})`
    const flatNode = {
      id: node.id,
      name: node.name,
      children: node.children,
      parentPath: parentPath,
    }

    result.push(flatNode)

    if (node.children && node.children.length > 0) {
      const childrenFlat = flattenTree(node.children, currentPath)
      result = result.concat(childrenFlat)
    }
  }

  return result
}

export function getFileCategoryFromMimeType(mimeType: string): string {
  if (!mimeType) return ''

  if (mimeType.startsWith('image/')) return 'image'
  if (mimeType.startsWith('video/')) return 'video'
  if (mimeType.startsWith('audio/')) return 'audio'
  if (mimeType.startsWith('text/')) return 'doc' // treat plain text as document
  if (mimeType === 'application/pdf') return 'doc'
  if (
    mimeType.includes('word') ||
    mimeType.includes('excel') ||
    mimeType.includes('powerpoint')
  )
    return 'doc'
  if (
    mimeType.includes('zip') ||
    mimeType.includes('rar') ||
    mimeType.includes('gzip')
  )
    return 'archive'
  if (
    mimeType.includes('x-msdownload') ||
    mimeType.includes('x-msdos-program') ||
    mimeType.includes('x-sh')
  )
    return 'executable'
  if (mimeType.includes('font')) return 'font'
  if (mimeType.includes('android') || mimeType.includes('ios'))
    return 'mobile-app'

  return 'other'
}
