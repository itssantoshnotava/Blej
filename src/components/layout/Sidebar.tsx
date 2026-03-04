import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Search, Library, PlusSquare, Heart } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const navItems = [
  { icon: Home, label: 'Home', to: '/' },
  { icon: Search, label: 'Search', to: '/search' },
  { icon: Library, label: 'Library', to: '/library' },
];

export const Sidebar = () => {
  return (
    <aside className="w-[260px] bg-bg-primary flex flex-col border-r border-border h-full">
      <div className="p-6">
        <h1 className="text-2xl font-display font-bold tracking-tighter text-white flex items-center gap-2">
          <div className="w-8 h-8 bg-[var(--accent)] rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-full" />
          </div>
          Obsidian
        </h1>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              twMerge(
                'flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group',
                isActive 
                  ? 'bg-bg-elevated text-white' 
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-hover'
              )
            }
          >
            <item.icon className="w-5 h-5" />
            <span className="font-medium">{item.label}</span>
          </NavLink>
        ))}

        <div className="pt-6 pb-2 px-4">
          <p className="text-[10px] uppercase tracking-widest font-bold text-text-muted">Your Collection</p>
        </div>

        <button className="w-full flex items-center gap-4 px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-bg-hover rounded-lg transition-all duration-200 group">
          <div className="w-5 h-5 bg-text-muted group-hover:bg-text-primary rounded-sm flex items-center justify-center transition-colors">
            <PlusSquare className="w-4 h-4 text-bg-primary" />
          </div>
          <span className="font-medium">Create Playlist</span>
        </button>

        <button className="w-full flex items-center gap-4 px-4 py-3 text-text-secondary hover:text-text-primary hover:bg-bg-hover rounded-lg transition-all duration-200 group">
          <div className="w-5 h-5 bg-gradient-to-br from-indigo-600 to-blue-300 rounded-sm flex items-center justify-center">
            <Heart className="w-3 h-3 text-white fill-white" />
          </div>
          <span className="font-medium">Liked Songs</span>
        </button>
      </nav>

      <div className="p-6 mt-auto">
        <div className="p-4 bg-bg-elevated rounded-xl border border-border">
          <p className="text-xs font-bold text-white mb-1">Hi-Fi Audio</p>
          <p className="text-[10px] text-text-secondary leading-relaxed">
            Streaming lossless quality from TIDAL's catalog.
          </p>
        </div>
      </div>
    </aside>
  );
};
