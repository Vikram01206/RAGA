/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Preferences } from '@capacitor/preferences';
import { ScannerService } from './services/ScannerService';
import { useLibraryStore } from './store/libraryStore';
import { usePlayerStore } from './store/playerStore';
import Onboarding from './components/Onboarding';
import LibraryScreen from './components/LibraryScreen';
import NowPlaying from './components/NowPlaying';
import MiniPlayer from './components/MiniPlayer';

type Screen = 'loading' | 'onboarding' | 'library' | 'player';

export default function App() {
  const [screen, setScreen] = useState<Screen>('loading');
  const { folderUri, isScanning } = useLibraryStore();
  const { currentSong } = usePlayerStore();

  useEffect(() => {
    const init = async () => {
      // 1. Check if onboarded
      const { value: onboarded } = await Preferences.get({ key: 'raga_onboarded' });
      
      if (!onboarded) {
        setScreen('onboarding');
        return;
      }

      // 2. Try auto-scan
      const found = await ScannerService.checkPersistedAndAutoScan();
      if (!found) {
        setScreen('onboarding');
      } else {
        setScreen('library');
      }
    };
    init();
  }, []);

  if (screen === 'loading') {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-cream">
        <h1 className="font-display text-4xl animate-pulse">RAGA</h1>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen flex-col bg-cream text-ink">
      {screen === 'onboarding' && (
        <Onboarding onComplete={() => setScreen('library')} />
      )}
      
      {screen === 'library' && (
        <>
          <LibraryScreen onOpenPlayer={() => setScreen('player')} />
          {currentSong && <MiniPlayer onClick={() => setScreen('player')} />}
        </>
      )}

      {screen === 'player' && (
        <NowPlaying onBack={() => setScreen('library')} />
      )}

      {isScanning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-cream/80 backdrop-blur-sm px-8">
          <div className="brutal-card bg-cream p-8 w-full max-w-sm text-center">
            <div className="mb-4 h-12 w-12 mx-auto border-4 border-crimson border-t-transparent rounded-full animate-spin"></div>
            <h2 className="font-display text-2xl mb-2">Scanning Library</h2>
            <p className="text-xs uppercase tracking-widest text-ink-muted">Discovering your rhythm...</p>
          </div>
        </div>
      )}
    </div>
  );
}
