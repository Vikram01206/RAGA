import { create } from 'zustand'
import type { Song } from '../store/libraryStore'

type RepeatMode = 'off' | 'all' | 'one'

interface PlayerState {
  currentSong: Song | null
  queue: Song[]
  queueIndex: number
  playing: boolean
  progress: number
  duration: number
  currentTime: number
  volume: number
  shuffle: boolean
  repeat: RepeatMode
  speed: number
  liked: string[]
  
  setCurrentSong: (song: Song | null) => void
  setQueue: (songs: Song[], startIndex?: number) => void
  setPlaying: (v: boolean) => void
  setProgress: (v: number) => void
  setDuration: (v: number) => void
  setCurrentTime: (v: number) => void
  setVolume: (v: number) => void
  toggleShuffle: () => void
  cycleRepeat: () => void
  setSpeed: (v: number) => void
  toggleLike: (uri: string) => void
  isLiked: (uri: string) => boolean
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentSong: null,
  queue: [],
  queueIndex: -1,
  playing: false,
  progress: 0,
  duration: 0,
  currentTime: 0,
  volume: 80,
  shuffle: false,
  repeat: 'off',
  speed: 1,
  liked: [],

  setCurrentSong: (song) => set({ currentSong: song }),
  setQueue: (songs, startIndex = 0) => set({ 
    queue: songs, 
    queueIndex: startIndex,
    currentSong: songs[startIndex] || null 
  }),
  setPlaying: (playing) => set({ playing }),
  setProgress: (progress) => set({ progress }),
  setDuration: (duration) => set({ duration }),
  setCurrentTime: (currentTime) => set({ currentTime }),
  setVolume: (volume) => set({ volume }),
  toggleShuffle: () => set((s) => ({ shuffle: !s.shuffle })),
  cycleRepeat: () => set((s) => {
    const modes: RepeatMode[] = ['off', 'all', 'one']
    const next = modes[(modes.indexOf(s.repeat) + 1) % modes.length]
    return { repeat: next }
  }),
  setSpeed: (speed) => set({ speed }),
  toggleLike: (uri) => set((s) => ({
    liked: s.liked.includes(uri) ? s.liked.filter(u => u !== uri) : [...s.liked, uri]
  })),
  isLiked: (uri) => get().liked.includes(uri),
}))
