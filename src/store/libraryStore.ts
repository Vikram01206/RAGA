import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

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

interface LibraryState {
  folders: FolderGroup[]
  folderUri: string | null
  isScanning: boolean
  scanProgress: { done: number; total: number; current: string }
  lastScanned: number | null
  setFolders: (folders: FolderGroup[]) => void
  setFolderUri: (uri: string | null) => void
  setScanning: (v: boolean) => void
  setScanProgress: (p: { done: number; total: number; current: string }) => void
  getAllSongs: () => Song[]
  getRecentSongs: () => Song[]
  clearLibrary: () => void
}

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set, get) => ({
      folders: [],
      folderUri: null,
      isScanning: false,
      scanProgress: { done: 0, total: 0, current: '' },
      lastScanned: null,
      setFolders: (folders) => set({ folders, lastScanned: Date.now() }),
      setFolderUri: (uri) => set({ folderUri: uri }),
      setScanning: (isScanning) => set({ isScanning }),
      setScanProgress: (scanProgress) => set({ scanProgress }),
      getAllSongs: () => get().folders.flatMap(f => f.songs),
      getRecentSongs: () =>
        get().folders.flatMap(f => f.songs)
          .sort((a, b) => b.lastModified - a.lastModified)
          .slice(0, 100),
      clearLibrary: () => set({ folders: [], lastScanned: null, folderUri: null }),
    }),
    { 
      name: 'raga-library',
      storage: createJSONStorage(() => localStorage)
    }
  )
)
