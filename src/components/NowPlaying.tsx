import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, ChevronDown, Heart, ListPlus } from 'lucide-react';
import { usePlayerStore } from '../store/playerStore';
import { Player } from '../services/PlayerService';
import { motion } from 'motion/react';

interface NowPlayingProps {
  onBack: () => void;
}

export default function NowPlaying({ onBack }: NowPlayingProps) {
  const { 
    currentSong, playing, progress, duration, currentTime, 
    shuffle, repeat, toggleShuffle, cycleRepeat, speed, liked, toggleLike
  } = usePlayerStore();

  if (!currentSong) return null;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex h-full flex-col bg-[#f0f4f8] p-6 md:p-10">
      {/* Header */}
      <header className="flex items-center justify-between mb-6 md:mb-12">
        <button onClick={onBack} className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg border border-[#dee3e9]">
          <ChevronDown size={20} className="text-[#44474e]" />
        </button>
        <div className="text-center">
          <p className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.4em] text-crimson">Now Playing</p>
        </div>
        <button className="w-10 h-10 md:w-12 md:h-12 bg-white rounded-xl md:rounded-2xl flex items-center justify-center shadow-lg border border-[#dee3e9]">
          <ListPlus size={20} className="text-[#44474e]" />
        </button>
      </header>

      {/* Album Art Container */}
      <div className="flex-1 flex flex-col items-center justify-center py-4 md:py-8">
        <motion.div 
          animate={playing ? { rotate: 360 } : {}}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-80 md:h-80 mb-8 md:mb-12"
        >
          <div className="absolute inset-0 rounded-[3rem] md:rounded-[4rem] bg-[#2d3135] overflow-hidden flex items-center justify-center text-white border-[8px] md:border-[12px] border-[#1a1c1e] shadow-2xl">
            {/* Placeholder for art */}
            <div className="text-center px-4 md:px-6">
              <h4 className="text-[8px] md:text-[10px] font-black uppercase tracking-widest opacity-40 mb-2 md:mb-4">Original Audio</h4>
              <p className="text-heading text-2xl md:text-3xl tracking-tighter truncate w-40 md:w-56">{currentSong.name}</p>
            </div>
            
            <div className="absolute inset-4 md:inset-6 border-2 border-white/5 rounded-full"></div>
            <div className="absolute w-10 h-10 md:w-12 md:h-12 bg-white rounded-2xl md:rounded-3xl flex items-center justify-center shadow-inner">
                <div className="w-2 h-2 bg-[#1a1c1e] rounded-full"></div>
            </div>
          </div>
        </motion.div>

        <div className="text-center w-full px-2 mb-8 md:mb-12">
          <h2 className="text-heading text-4xl md:text-6xl text-[#1a1c1e] mb-3 md:mb-4 px-2 truncate">
            {currentSong.name}
          </h2>
          <div className="inline-block px-3 py-1 bg-[#d3e4ff] rounded-full border border-crimson/20">
            <p className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em] text-crimson">
              {currentSong.folderName}
            </p>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-8 md:mb-12">
        <div className="relative h-4 md:h-6 w-full bg-[#e1e2e5] rounded-full overflow-hidden mb-3 md:mb-4 border border-[#dee3e9] shadow-inner">
          <div 
            className="absolute top-0 left-0 h-full bg-crimson shadow-lg" 
            style={{ width: `${progress}%` }}
          ></div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={progress}
            onChange={(e) => Player.seek(parseFloat(e.target.value))}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
          />
        </div>
        <div className="flex justify-between font-black text-[10px] md:text-[11px] text-[#44474e] uppercase tracking-widest px-1 md:px-2">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mb-8 md:mb-12 px-2 md:px-4">
        <button 
          onClick={toggleShuffle}
          className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center transition-all ${shuffle ? 'bg-crimson text-white shadow-lg' : 'text-[#44474e] bg-white border border-[#dee3e9]'}`}
        >
          <Shuffle size={18} />
        </button>

        <div className="flex items-center gap-4 md:gap-8">
          <button onClick={() => Player.prev()} className="text-[#1a1c1e] active:scale-90 transition-transform">
            <SkipBack className="w-8 h-8 md:w-11 md:h-11" fill="currentColor" />
          </button>
          
          <button 
            onClick={() => Player.togglePlay()}
            className="w-16 h-16 md:w-24 md:h-24 bg-[#1a1c1e] text-white rounded-[2rem] md:rounded-[2.5rem] flex items-center justify-center shadow-2xl active:scale-95 transition-all"
          >
            {playing ? <Pause className="w-8 h-8 md:w-11 md:h-11" fill="currentColor" /> : <Play className="w-8 h-8 md:w-11 md:h-11 ml-1 md:ml-2" fill="currentColor" />}
          </button>

          <button onClick={() => Player.next()} className="text-[#1a1c1e] active:scale-90 transition-transform">
            <SkipForward className="w-8 h-8 md:w-11 md:h-11" fill="currentColor" />
          </button>
        </div>

        <button 
          onClick={cycleRepeat}
          className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center transition-all relative ${repeat !== 'off' ? 'bg-crimson text-white shadow-lg' : 'text-[#44474e] bg-white border border-[#dee3e9]'}`}
        >
          <Repeat size={18} />
          {repeat === 'one' && <span className="absolute -top-1 -right-1 bg-[#ba1a1a] text-white text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#f0f4f8]">1</span>}
        </button>
      </div>

      {/* Secondary Actions */}
      <div className="flex justify-center gap-4 md:gap-6 mb-8 md:mb-12">
        <button 
          onClick={() => toggleLike(currentSong.uri)}
          className={`flex-1 max-w-[140px] md:max-w-[160px] py-3 md:py-4 rounded-2xl md:rounded-3xl border-2 font-black text-[10px] md:text-xs uppercase tracking-widest flex items-center justify-center gap-2 md:gap-3 transition-all ${liked.includes(currentSong.uri) ? 'bg-[#ba1a1a] border-[#ba1a1a] text-white shadow-lg' : 'border-[#dee3e9] text-[#44474e] bg-white'}`}
        >
          <Heart className="w-4 h-4 md:w-[18px] md:h-[18px]" fill={liked.includes(currentSong.uri) ? 'currentColor' : 'none'} />
          LIKE
        </button>
        <button className="flex-1 max-w-[140px] md:max-w-[160px] py-3 md:py-4 rounded-2xl md:rounded-3xl border-2 border-[#dee3e9] bg-white text-[#44474e] font-black text-[10px] md:text-xs uppercase tracking-widest flex items-center justify-center gap-2 md:gap-3 active:scale-95 transition-all">
          <ListPlus className="w-4 h-4 md:w-[18px] md:h-[18px]" />
          ADD
        </button>
      </div>

      {/* Speed Selector */}
      <div className="bg-white rounded-2xl md:rounded-3xl p-1 md:p-2 border border-[#dee3e9] flex justify-between shadow-sm overflow-x-auto no-scrollbar">
        {[0.5, 0.75, 1, 1.25, 1.5, 2].map(s => (
          <button
            key={s}
            onClick={() => Player.setSpeed(s)}
            className={`min-w-[40px] md:min-w-[48px] py-2 md:py-3 text-[9px] md:text-[10px] font-black uppercase tracking-widest rounded-xl md:rounded-2xl transition-all ${speed === s ? 'bg-crimson text-white shadow-md' : 'text-[#44474e] hover:bg-[#f0f4f8]'}`}
          >
            {s}x
          </button>
        ))}
      </div>
    </div>
  );
}
