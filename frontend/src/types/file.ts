export type FileItem = {
  name: string
  type: 'file' | 'folder'
  children?: FileItem[]
}