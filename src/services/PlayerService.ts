import { usePlayerStore } from '../store/playerStore'
import type { Song } from '../store/libraryStore'

class AudioPlayer {
  private audio: HTMLAudioElement
  
  constructor() {
    this.audio = new Audio()
    this.audio.volume = 0.8
    this.setupListeners()
  }

  private setupListeners() {
    this.audio.ontimeupdate = () => {
      const s = usePlayerStore.getState()
      if (this.audio.duration) {
        s.setProgress((this.audio.currentTime / this.audio.duration) * 100)
        s.setCurrentTime(this.audio.currentTime)
      }
    }
    this.audio.onloadedmetadata = () => {
      usePlayerStore.getState().setDuration(this.audio.duration)
    }
    this.audio.onplay  = () => usePlayerStore.getState().setPlaying(true)
    this.audio.onpause = () => usePlayerStore.getState().setPlaying(false)
    this.audio.onended = () => this.handleEnded()
    this.audio.onerror = (e) => console.error('Audio error:', e)
  }

  load(song: Song) {
    // content:// URIs are supported by Capacitor's WebView
    this.audio.src = song.uri
    this.audio.load()
    this.audio.play().catch((err) => {
      console.warn('Initial play failed, retrying...', err)
      setTimeout(() => this.audio.play(), 300)
    })
    usePlayerStore.getState().setCurrentSong(song)
    this.updateMediaSession(song)
  }

  togglePlay()  { 
    if (this.audio.src) {
        this.audio.paused ? this.audio.play() : this.audio.pause() 
    }
  }

  seek(pct: number) { 
    if (this.audio.duration) {
        this.audio.currentTime = (pct / 100) * this.audio.duration 
    }
  }

  setVolume(v: number) { 
    this.audio.volume = v / 100 
    usePlayerStore.getState().setVolume(v)
  }

  setSpeed(s: number)  { 
    this.audio.playbackRate = s 
    usePlayerStore.getState().setSpeed(s)
  }

  next() {
    const { queue, queueIndex, shuffle, repeat } = usePlayerStore.getState()
    if (!queue.length) return
    if (repeat === 'one') { 
        this.audio.currentTime = 0; 
        this.audio.play(); 
        return 
    }
    
    let ni = (queueIndex + 1) % queue.length
    if (shuffle) {
      ni = Math.floor(Math.random() * queue.length)
    }
    
    usePlayerStore.getState().setQueue(queue, ni)
    this.load(queue[ni])
  }

  prev() {
    if (this.audio.currentTime > 3) { 
        this.audio.currentTime = 0; 
        return 
    }
    const { queue, queueIndex, shuffle } = usePlayerStore.getState()
    if (!queue.length) return

    let ni = (queueIndex - 1 + queue.length) % queue.length
    if (shuffle) {
      ni = Math.floor(Math.random() * queue.length)
    }
    
    usePlayerStore.getState().setQueue(queue, ni)
    this.load(queue[ni])
  }

  private handleEnded() {
    const { repeat } = usePlayerStore.getState()
    if (repeat === 'one') { 
        this.audio.currentTime = 0; 
        this.audio.play() 
    } else {
        this.next()
    }
  }

  private updateMediaSession(song: Song) {
    if (!('mediaSession' in navigator)) return
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.name, 
      artist: song.folderName,
      album: 'RAGA Library'
    })
    navigator.mediaSession.setActionHandler('play',  () => this.audio.play())
    navigator.mediaSession.setActionHandler('pause', () => this.audio.pause())
    navigator.mediaSession.setActionHandler('previoustrack', () => this.prev())
    navigator.mediaSession.setActionHandler('nexttrack', () => this.next())
  }
}

export const Player = new AudioPlayer()
