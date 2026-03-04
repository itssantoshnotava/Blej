import React from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  Repeat, 
  Shuffle, 
  Heart, 
  ListMusic, 
  Maximize2 
} from 'lucide-react';
import { usePlayerStore } from '../../store/playerStore';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { buildCoverArtUrl } from '../../api/client';
import { formatTime } from '../../utils/formatTime';
import { motion, AnimatePresence } from 'framer-motion';

export const PlayerBar = () => {
  const { 
    currentTrack, 
    isPlaying, 
    setIsPlaying, 
    next, 
    prev, 
    volume, 
    setVolume, 
    isMuted, 
    setIsMuted,
    repeatMode,
    setRepeatMode,
    isShuffle,
    setIsShuffle
  } = usePlayerStore();
  
  const { currentTime, duration, seek } = useAudioPlayer();

  if (!currentTrack) return null;

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="h-[92px] bg-bg-primary border-t border-border px-4 flex items-center justify-between relative z-50">
      {/* Left: Track Info */}
      <div className="flex items-center gap-4 w-[30%]">
        <motion.div 
          layoutId="player-art"
          className="w-14 h-14 rounded-lg overflow-hidden shadow-2xl border border-border flex-shrink-0"
        >
          <img 
            src={buildCoverArtUrl(currentTrack.coverArt, 100)} 
            alt={currentTrack.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="min-w-0">
          <h4 className="text-sm font-bold text-white truncate hover:underline cursor-pointer">
            {currentTrack.title}
          </h4>
          <p className="text-xs text-text-secondary truncate hover:text-text-primary cursor-pointer">
            {currentTrack.artist}
          </p>
        </div>
        <button className="text-text-secondary hover:text-[var(--accent)] transition-colors ml-2">
          <Heart className="w-4 h-4" />
        </button>
      </div>

      {/* Center: Controls */}
      <div className="flex flex-col items-center gap-2 max-w-[40%] w-full">
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setIsShuffle(!isShuffle)}
            className={`transition-colors ${isShuffle ? 'text-[var(--accent)]' : 'text-text-secondary hover:text-text-primary'}`}
          >
            <Shuffle className="w-4 h-4" />
          </button>
          <button 
            onClick={prev}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-black fill-current" />
            ) : (
              <Play className="w-5 h-5 text-black fill-current ml-0.5" />
            )}
          </button>
          <button 
            onClick={next}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>
          <button 
            onClick={() => {
              const modes: ('none' | 'one' | 'all')[] = ['none', 'one', 'all'];
              const nextIndex = (modes.indexOf(repeatMode) + 1) % modes.length;
              setRepeatMode(modes[nextIndex]);
            }}
            className={`transition-colors relative ${repeatMode !== 'none' ? 'text-[var(--accent)]' : 'text-text-secondary hover:text-text-primary'}`}
          >
            <Repeat className="w-4 h-4" />
            {repeatMode === 'one' && (
              <span className="absolute -top-1 -right-1 text-[8px] font-bold bg-bg-primary px-0.5">1</span>
            )}
          </button>
        </div>

        <div className="flex items-center gap-2 w-full">
          <span className="text-[10px] font-mono text-text-muted w-10 text-right">
            {formatTime(currentTime)}
          </span>
          <div 
            className="flex-1 h-1 bg-bg-elevated rounded-full relative group cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const percent = x / rect.width;
              seek(percent * duration);
            }}
          >
            <div 
              className="absolute top-0 left-0 h-full bg-white group-hover:bg-[var(--accent)] rounded-full transition-colors"
              style={{ width: `${progress}%` }}
            />
            <div 
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
              style={{ left: `${progress}%`, marginLeft: '-6px' }}
            />
          </div>
          <span className="text-[10px] font-mono text-text-muted w-10">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Right: Volume & Extra */}
      <div className="flex items-center justify-end gap-4 w-[30%]">
        <button className="text-text-secondary hover:text-text-primary transition-colors">
          <ListMusic className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2 group w-32">
          <button 
            onClick={() => setIsMuted(!isMuted)}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <div 
            className="flex-1 h-1 bg-bg-elevated rounded-full relative cursor-pointer"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              const newVolume = Math.max(0, Math.min(1, x / rect.width));
              setVolume(newVolume);
              if (isMuted) setIsMuted(false);
            }}
          >
            <div 
              className="absolute top-0 left-0 h-full bg-text-secondary group-hover:bg-[var(--accent)] rounded-full transition-colors"
              style={{ width: `${isMuted ? 0 : volume * 100}%` }}
            />
          </div>
        </div>
        <button className="text-text-secondary hover:text-text-primary transition-colors">
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
