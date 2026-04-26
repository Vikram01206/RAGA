import { registerPlugin } from '@capacitor/core'

export interface Song {
  name: string
  fileName: string
  uri: string
  folderName: string
  size: number
  lastModified: number
  extension: string
}

export interface FolderGroup {
  folderName: string
  songCount: number
  songs: Song[]
}

export interface ScanResult {
  folders: FolderGroup[]
  totalSongs: number
}

export interface RagaScannerPlugin {
  openFolderPicker(): Promise<{ uri: string }>
  scanFolder(options: { uri: string }): Promise<ScanResult>
  checkPersistedUri(): Promise<{ hasUri: boolean; uri?: string }>
  releasePermissions(options: { uri: string }): Promise<void>
}

const RagaScanner = registerPlugin<RagaScannerPlugin>('RagaScanner')
export default RagaScanner
