import { Music, Play } from 'lucide-react';
import type { Song } from '../store/libraryStore';

interface SongRowProps {
  song: Song;
  active?: boolean;
  onClick: () => void;
}

export default function SongRow({ song, active, onClick }: SongRowProps) {
  const formatDuration = (ms: number) => {
    // In SAF we don't always get duration on scan, but if we did:
    return "0:00"; // Placeholder as we load real duration on play
  };

  return (
    <div 
      onClick={onClick}
      className={`group flex items-center gap-4 md:gap-6 p-4 md:p-6 rounded-2xl md:rounded-[2rem] transition-all cursor-pointer active:scale-[0.98] mb-2 border ${
        active ? 'bg-crimson border-crimson shadow-xl' : 'bg-white border-[#dee3e9] hover:border-[#ba1a1a]/30 shadow-sm'
      }`}
    >
      <div className={`w-12 h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center flex-shrink-0 transition-colors shadow-inner ${
        active ? 'bg-white/20 text-white' : 'bg-[#f0f4f8] text-[#44474e]'
      }`}>
        {active ? (
          <div className="flex gap-[2px] md:gap-[3px] items-end h-4 md:h-5">
             <div className="w-1 bg-white animate-[bounce_0.6s_infinite_0s]"></div>
             <div className="w-1 bg-white animate-[bounce_0.6s_infinite_0.2s]"></div>
             <div className="w-1 bg-white animate-[bounce_0.6s_infinite_0.4s]"></div>
          </div>
        ) : (
          <div className="text-lg md:text-xl font-black">▶</div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h4 className={`text-base md:text-xl font-black truncate tracking-tighter uppercase leading-tight ${active ? 'text-white' : 'text-[#1a1c1e]'}`}>
          {song.name}
        </h4>
        <p className={`text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] truncate opacity-70 ${active ? 'text-white' : 'text-[#44474e]'}`}>
          {song.folderName} • {song.extension.toUpperCase()}
        </p>
      </div>

      <div className={`text-[10px] font-black uppercase tracking-widest ${active ? 'text-white/60' : 'text-[#44474e] opacity-40'}`}>
        {song.extension}
      </div>
    </div>
  );
}
