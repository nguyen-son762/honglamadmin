export interface FolderDef {
  createdAt: string
  id: number
  documentId: string
  name: string
  pathId: number
  path: string
  updatedAt: string
  publishedAt: string
  locale: any
  children: Children
  files: Files
  parent?: FolderDef | null
}

export interface Children {
  count: number
}

export interface Files {
  count: number
}

export type CreateFolderReq = {
  name: string
  parent: number | null
}

export type UpdateFolderReq = {
  id: number
  data: CreateFolderReq
}
export interface FolderStructureDef {
  id: number
  name: string
  children: FolderStructureDef[]
}
