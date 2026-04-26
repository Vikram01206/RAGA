import { useState } from 'react';
import { useLibraryStore } from '../store/libraryStore';
import { usePlayerStore } from '../store/playerStore';
import { Player } from '../services/PlayerService';
import SongRow from './SongRow';
import { Search, Settings, RotateCcw, FolderPlus } from 'lucide-react';
import { ScannerService } from '../services/ScannerService';

interface LibraryScreenProps {
  onOpenPlayer: () => void;
}

type Tab = 'folders' | 'songs' | 'recent';

export default function LibraryScreen({ onOpenPlayer }: LibraryScreenProps) {
  const [activeTab, setActiveTab] = useState<Tab>('folders');
  const { folders, getAllSongs, getRecentSongs, folderUri } = useLibraryStore();
  const { currentSong } = usePlayerStore();

  const songs = getAllSongs();
  const recent = getRecentSongs();

  const handlePlaySong = (song: any, list: any[]) => {
    const idx = list.findIndex(s => s.uri === song.uri);
    Player.load(song);
    usePlayerStore.getState().setQueue(list, idx);
  };

  return (
    <div className="flex flex-1 flex-col bg-[#f0f4f8]">
      {/* Header */}
      <header className="p-4 md:p-8 pb-4 bg-[#f0f4f8] sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4 md:mb-8">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-widest text-crimson mb-1 md:mb-2">Music Library</span>
            <h1 className="text-heading text-3xl md:text-5xl text-[#1a1c1e]">RAGA</h1>
          </div>
          <button 
            onClick={() => ScannerService.clearAndReset()}
            className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg border border-[#dee3e9]"
          >
            <Settings size={18} className="text-[#44474e]" />
          </button>
        </div>

        <div className="relative mb-4 md:mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" size={18} />
          <input 
            type="text" 
            placeholder="Search library..."
            className="w-full bg-white rounded-xl md:rounded-[1.5rem] pl-11 md:pl-12 pr-4 md:pr-6 py-3 md:py-4 text-sm font-bold border border-[#dee3e9] focus:outline-none focus:border-crimson shadow-sm transition-all"
          />
        </div>

        <div className="flex gap-2 md:gap-4 mb-1">
          {(['folders', 'songs', 'recent'] as Tab[]).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 md:px-4 py-2 text-[10px] md:text-xs font-black uppercase tracking-widest transition-all rounded-full ${
                activeTab === tab ? 'bg-crimson text-white shadow-md' : 'text-[#44474e] hover:bg-[#dee3e9]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 overflow-y-auto px-4 md:px-8 pb-32">
        {activeTab === 'folders' && (
          <div className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <button 
                onClick={() => folderUri && ScannerService.scanUri(folderUri)}
                className="bg-[#d3e4ff] rounded-2xl md:rounded-[2rem] p-4 md:p-6 flex flex-col items-center justify-center gap-2 shadow-sm border border-[#dee3e9] active:scale-95 transition-all"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl md:rounded-2xl flex items-center justify-center font-black text-crimson mb-1 flex-shrink-0">
                  <RotateCcw size={18} />
                </div>
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#001d35]">Scan</span>
              </button>
              <button 
                onClick={() => ScannerService.openPickerAndScan()}
                className="bg-[#2d3135] rounded-2xl md:rounded-[2rem] p-4 md:p-6 flex flex-col items-center justify-center gap-2 shadow-md active:scale-95 transition-all"
              >
                <div className="w-10 h-10 md:w-12 md:h-12 bg-crimson rounded-xl md:rounded-2xl flex items-center justify-center text-white mb-1 flex-shrink-0">
                  <FolderPlus size={18} />
                </div>
                <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-[#d3e4ff]">Add</span>
              </button>
            </div>

            {folders.length === 0 ? (
              <div className="py-20 text-center text-ink-muted">
                <p className="text-heading text-3xl mb-1 opacity-10 uppercase italic">Empty</p>
                <p className="text-[9px] font-black uppercase tracking-widest opacity-40">Ready for your sounds</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3 md:gap-4">
                {folders.map(folder => (
                  <div 
                    key={folder.folderName} 
                    className="bg-white rounded-2xl md:rounded-[2.5rem] p-4 md:p-8 flex items-center justify-between group border border-[#dee3e9] shadow-sm active:scale-[0.98] transition-all cursor-pointer"
                    onClick={() => setActiveTab('songs')}
                  >
                    <div className="flex items-center gap-4 md:gap-6">
                      <div className="w-12 h-12 md:w-16 md:h-16 bg-[#005fac] rounded-xl md:rounded-3xl flex items-center justify-center flex-shrink-0">
                        <FolderPlus className="text-white" size={20} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-black text-lg md:text-2xl tracking-tighter text-[#1a1c1e] leading-tight uppercase truncate max-w-[120px] md:max-w-[200px]">{folder.folderName}</h3>
                        <p className="text-[10px] font-black text-[#44474e] opacity-70 uppercase tracking-widest">{folder.songCount} TRKS</p>
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full border-2 border-[#1a1c1e] flex items-center justify-center group-hover:bg-[#1a1c1e] group-hover:text-white transition-all">
                      <span className="text-lg font-black">→</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'songs' && (
          <div className="space-y-1">
             {songs.length === 0 ? (
               <div className="py-20 text-center">Empty Library</div>
             ) : (
               songs.map(song => (
                <SongRow 
                  key={song.uri} 
                  song={song} 
                  active={currentSong?.uri === song.uri}
                  onClick={() => handlePlaySong(song, songs)}
                />
               ))
             )}
          </div>
        )}

        {activeTab === 'recent' && (
          <div className="space-y-1">
            {recent.map(song => (
               <SongRow 
                 key={song.uri} 
                 song={song} 
                 active={currentSong?.uri === song.uri}
                 onClick={() => handlePlaySong(song, recent)}
               />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
