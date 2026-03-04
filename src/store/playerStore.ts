import { create } from 'zustand';
import { Track } from '../types/api';

interface PlayerState {
  currentTrack: Track | null;
  queue: Track[];
  currentIndex: number;
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  repeatMode: 'none' | 'one' | 'all';
  isShuffle: boolean;
  
  // Actions
  setCurrentTrack: (track: Track | null) => void;
  setQueue: (queue: Track[]) => void;
  addToQueue: (track: Track) => void;
  playNext: (track: Track) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setVolume: (volume: number) => void;
  setIsMuted: (isMuted: boolean) => void;
  setRepeatMode: (mode: 'none' | 'one' | 'all') => void;
  setIsShuffle: (isShuffle: boolean) => void;
  
  // Navigation
  next: () => void;
  prev: () => void;
  playTrack: (track: Track, fromQueue?: Track[]) => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: null,
  queue: [],
  currentIndex: -1,
  isPlaying: false,
  volume: 0.8,
  isMuted: false,
  repeatMode: 'none',
  isShuffle: false,

  setCurrentTrack: (track) => set({ currentTrack: track }),
  setQueue: (queue) => set({ queue }),
  
  addToQueue: (track) => set((state) => ({ 
    queue: [...state.queue, track] 
  })),

  playNext: (track) => set((state) => {
    const newQueue = [...state.queue];
    newQueue.splice(state.currentIndex + 1, 0, track);
    return { queue: newQueue };
  }),

  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setVolume: (volume) => set({ volume }),
  setIsMuted: (isMuted) => set({ isMuted }),
  setRepeatMode: (repeatMode) => set({ repeatMode }),
  setIsShuffle: (isShuffle) => set({ isShuffle }),

  playTrack: (track, fromQueue) => {
    if (fromQueue) {
      const index = fromQueue.findIndex((t) => t.id === track.id);
      set({ 
        currentTrack: track, 
        queue: fromQueue, 
        currentIndex: index,
        isPlaying: true 
      });
    } else {
      set((state) => {
        const indexInQueue = state.queue.findIndex((t) => t.id === track.id);
        if (indexInQueue !== -1) {
          return { currentTrack: track, currentIndex: indexInQueue, isPlaying: true };
        } else {
          return { 
            currentTrack: track, 
            queue: [track], 
            currentIndex: 0, 
            isPlaying: true 
          };
        }
      });
    }
  },

  next: () => {
    const { queue, currentIndex, repeatMode, isShuffle } = get();
    if (queue.length === 0) return;

    let nextIndex = currentIndex + 1;
    
    if (isShuffle) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else if (nextIndex >= queue.length) {
      if (repeatMode === 'all') {
        nextIndex = 0;
      } else {
        set({ isPlaying: false });
        return;
      }
    }

    set({ 
      currentIndex: nextIndex, 
      currentTrack: queue[nextIndex],
      isPlaying: true 
    });
  },

  prev: () => {
    const { queue, currentIndex, repeatMode } = get();
    if (queue.length === 0) return;

    let prevIndex = currentIndex - 1;
    if (prevIndex < 0) {
      if (repeatMode === 'all') {
        prevIndex = queue.length - 1;
      } else {
        prevIndex = 0;
      }
    }

    set({ 
      currentIndex: prevIndex, 
      currentTrack: queue[prevIndex],
      isPlaying: true 
    });
  },
}));
