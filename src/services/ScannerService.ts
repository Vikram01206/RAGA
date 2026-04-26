import RagaScanner from '../plugins/RagaScanner'
import { useLibraryStore } from '../store/libraryStore'
import { Preferences } from '@capacitor/preferences'

const URI_KEY = 'raga_folder_uri'

export const ScannerService = {

  async checkPersistedAndAutoScan(): Promise<boolean> {
    try {
      const { hasUri, uri } = await RagaScanner.checkPersistedUri()
      if (hasUri && uri) {
        useLibraryStore.getState().setFolderUri(uri)
        await this.scanUri(uri)
        return true
      }
      
      const { value } = await Preferences.get({ key: URI_KEY })
      if (value) {
        useLibraryStore.getState().setFolderUri(value)
        await this.scanUri(value)
        return true
      }
    } catch (e) {
      console.error('Auto-scan failed:', e)
    }
    return false
  },

  async openPickerAndScan(): Promise<void> {
    try {
      const { uri } = await RagaScanner.openFolderPicker()
      await Preferences.set({ key: URI_KEY, value: uri })
      useLibraryStore.getState().setFolderUri(uri)
      await this.scanUri(uri)
    } catch (e: any) {
      if (!e.message?.includes('cancelled')) throw e
    }
  },

  async scanUri(uri: string): Promise<void> {
    const store = useLibraryStore.getState()
    store.setScanning(true)
    store.setScanProgress({ done: 0, total: 0, current: 'Scanning local frequencies…' })
    try {
      const result = await RagaScanner.scanFolder({ uri })
      const sorted = [...result.folders].sort((a, b) => b.songCount - a.songCount)
      store.setFolders(sorted)
    } catch (e) {
      console.error('Scan failed:', e)
      throw e
    } finally {
      store.setScanning(false)
    }
  },

  async clearAndReset(): Promise<void> {
    const { folderUri } = useLibraryStore.getState()
    if (folderUri) {
      try {
        await RagaScanner.releasePermissions({ uri: folderUri })
      } catch (e) {
        console.error('Release permissions failed:', e)
      }
    }
    await Preferences.remove({ key: URI_KEY })
    useLibraryStore.getState().clearLibrary()
  }
}
