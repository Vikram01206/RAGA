import { Play, Pause, SkipForward } from 'lucide-react';
import { usePlayerStore } from '../store/playerStore';
import { Player } from '../services/PlayerService';

interface MiniPlayerProps {
  onClick: () => void;
}

export default function MiniPlayer({ onClick }: MiniPlayerProps) {
  const { currentSong, playing, progress } = usePlayerStore();

  if (!currentSong) return null;

  return (
    <div 
      className="fixed bottom-4 left-4 right-4 h-20 md:h-24 bg-white rounded-2xl md:rounded-[2rem] shadow-2xl border border-[#dee3e9] z-20 flex items-center px-4 md:px-6 gap-4 md:gap-6 active:scale-[0.98] transition-all"
      onClick={onClick}
    >
      {/* Progress Strip */}
      <div className="absolute top-0 left-6 right-6 h-1 bg-[#f0f4f8] rounded-full overflow-hidden mt-3 md:mt-4">
        <div 
          className="h-full bg-crimson"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="w-10 h-10 md:w-14 md:h-14 bg-[#2d3135] rounded-xl md:rounded-2xl flex-shrink-0 overflow-hidden flex items-center justify-center text-white border-2 border-[#1a1c1e] shadow-md mt-2">
        <div className="text-[6px] md:text-[8px] font-black uppercase tracking-widest opacity-40">ART</div>
      </div>

      <div className="flex-1 min-w-0 mt-2">
        <h3 className="font-black text-sm md:text-lg truncate uppercase tracking-tighter text-[#1a1c1e] leading-tight">{currentSong.name}</h3>
        <p className="text-[8px] md:text-[10px] text-[#44474e] font-black uppercase tracking-widest truncate opacity-60">{currentSong.folderName}</p>
      </div>

      <div className="flex items-center gap-2 md:gap-4 mt-2" onClick={(e) => e.stopPropagation()}>
        <button 
          onClick={() => Player.togglePlay()}
          className="w-10 h-10 md:w-12 md:h-12 bg-[#1a1c1e] text-white rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg active:scale-90 transition-all"
        >
          {playing ? <Pause size={18} md:size={20} fill="currentColor" /> : <Play size={18} md:size={20} className="ml-1" fill="currentColor" />}
        </button>
      </div>
    </div>
  );
}
