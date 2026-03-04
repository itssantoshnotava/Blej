import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { apiClient, getParams, unwrap, buildCoverArtUrl } from '../api/client';
import { Track } from '../types/api';
import { Play, Heart, MoreHorizontal } from 'lucide-react';
import { usePlayerStore } from '../store/playerStore';
import { motion } from 'framer-motion';

export const Home = () => {
  const { playTrack } = usePlayerStore();

  const { data: randomSongs, isLoading } = useQuery({
    queryKey: ['random-songs'],
    queryFn: async () => {
      const response = await apiClient.get('/getRandomSongs', {
        params: getParams({ size: 20 }),
      });
      return unwrap(response.data, 'randomSongs')?.song as Track[];
    },
  });

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="h-12 w-64 bg-bg-elevated rounded-lg animate-pulse" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="aspect-square bg-bg-elevated rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <section>
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-4xl font-display font-bold tracking-tighter text-white">
            Discovery
          </h2>
          <button className="text-xs font-bold uppercase tracking-widest text-text-muted hover:text-white transition-colors">
            See All
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {randomSongs?.map((track, index) => (
            <motion.div
              key={track.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              className="group relative bg-bg-secondary p-4 rounded-2xl border border-border hover:bg-bg-elevated transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            >
              <div className="relative aspect-square rounded-xl overflow-hidden mb-4 shadow-lg">
                <img
                  src={buildCoverArtUrl(track.coverArt, 500)}
                  alt={track.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button 
                    onClick={() => playTrack(track, randomSongs)}
                    className="w-14 h-14 rounded-full bg-[var(--accent)] flex items-center justify-center shadow-2xl transform scale-90 group-hover:scale-100 transition-transform duration-300"
                  >
                    <Play className="w-7 h-7 text-black fill-current ml-1" />
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="font-bold text-white truncate text-sm">
                  {track.title}
                </h3>
                <p className="text-xs text-text-secondary truncate hover:underline cursor-pointer">
                  {track.artist}
                </p>
              </div>

              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                <button className="p-2 rounded-full bg-black/60 backdrop-blur-md text-white hover:text-[var(--accent)] transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-full bg-black/60 backdrop-blur-md text-white hover:text-[var(--accent)] transition-colors">
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between mb-6">
          <h2 className="text-2xl font-display font-bold tracking-tighter text-white">
            Quick Picks
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-2">
          {randomSongs?.slice(0, 9).map((track) => (
            <div 
              key={track.id}
              className="flex items-center gap-4 p-2 rounded-lg hover:bg-bg-hover group transition-colors cursor-pointer"
              onClick={() => playTrack(track, randomSongs)}
            >
              <div className="w-12 h-12 rounded-md overflow-hidden flex-shrink-0 relative">
                <img 
                  src={buildCoverArtUrl(track.coverArt, 100)} 
                  alt={track.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <Play className="w-4 h-4 text-white fill-current" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">{track.title}</p>
                <p className="text-xs text-text-secondary truncate">{track.artist}</p>
              </div>
              <p className="text-[10px] font-mono text-text-muted opacity-0 group-hover:opacity-100 transition-opacity">
                {Math.floor(track.duration / 60)}:{(track.duration % 60).toString().padStart(2, '0')}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
