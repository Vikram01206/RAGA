import { ScannerService } from '../services/ScannerService';
import { Preferences } from '@capacitor/preferences';

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const handleSelectFolder = async () => {
    try {
      await ScannerService.openPickerAndScan();
      await Preferences.set({ key: 'raga_onboarded', value: 'true' });
      onComplete();
    } catch (e) {
      console.error('Onboarding folder selection failed', e);
    }
  };

  return (
    <div className="flex flex-1 flex-col items-center justify-center p-6 bg-[#f8fafc]">
      <div className="text-center mb-10 md:mb-16">
        <p className="font-bold text-[10px] uppercase tracking-[0.4em] text-crimson mb-3">Pure Audio Experience</p>
        <h1 className="text-heading text-6xl md:text-8xl mb-4 text-[#1a1c1e]">RAGA</h1>
        <p className="font-bold text-[#44474e] max-w-xs md:max-w-sm mx-auto text-sm md:text-base">
          "A music player that loves your library as much as you do."
        </p>
      </div>

      <div className="brutal-card bg-white p-6 md:p-10 mb-8 w-full max-w-lg border-[#dee3e9] rounded-[2.5rem] md:rounded-[3rem]">
        <h2 className="text-xl md:text-2xl font-black text-[#1a1c1e] mb-6 md:mb-8 uppercase tracking-tight">What RAGA Needs</h2>
        <ul className="space-y-4 md:space-y-6">
          <li className="flex items-center gap-4 md:gap-6">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#d3e4ff] rounded-[1.2rem] md:rounded-[1.5rem] flex items-center justify-center shrink-0">
              <span className="text-2xl md:text-3xl">📁</span>
            </div>
            <div>
              <p className="font-extrabold text-base md:text-lg text-[#1a1c1e]">Music Folder Access</p>
              <p className="text-[#44474e] text-xs font-medium">Files stay on your device.</p>
            </div>
          </li>
          <li className="flex items-center gap-4 md:gap-6">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#d3e4ff] rounded-[1.2rem] md:rounded-[1.5rem] flex items-center justify-center shrink-0">
              <span className="text-2xl md:text-3xl">🔍</span>
            </div>
            <div>
              <p className="font-extrabold text-base md:text-lg text-[#1a1c1e]">Deep Scan System</p>
              <p className="text-[#44474e] text-xs font-medium">Finds MP3, FLAC, WAV...</p>
            </div>
          </li>
          <li className="flex items-center gap-4 md:gap-6">
            <div className="w-12 h-12 md:w-16 md:h-16 bg-[#2d3135] rounded-[1.2rem] md:rounded-[1.5rem] flex items-center justify-center shrink-0">
              <span className="text-2xl md:text-3xl">🔒</span>
            </div>
            <div>
              <p className="font-extrabold text-base md:text-lg text-white">100% Offline</p>
              <p className="text-[#f0f4f8] opacity-60 text-xs font-medium">Zero uploads. Privacy first.</p>
            </div>
          </li>
        </ul>
      </div>

      <div className="w-full max-w-lg space-y-4">
        <button 
          onClick={handleSelectFolder}
          className="brutal-btn-primary w-full py-5 md:py-6 text-base md:text-lg font-black uppercase tracking-widest shadow-xl"
        >
          Select Music Folder
        </button>
        
        <button 
          onClick={onComplete}
          className="w-full py-4 text-[10px] font-black uppercase tracking-[0.3em] text-[#44474e] hover:text-[#1a1c1e]"
        >
          Skip — Set up later
        </button>
      </div>
    </div>
  );
}
