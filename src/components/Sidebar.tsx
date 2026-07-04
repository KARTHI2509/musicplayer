import React, { useState } from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { 
  Home, 
  TrendingUp, 
  Search, 
  Library, 
  Heart, 
  History, 
  User, 
  Settings, 
  Plus, 
  ChevronLeft, 
  ChevronRight,
  Disc,
  ListMusic
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { 
    activePage, 
    setActivePage, 
    playlists, 
    createPlaylist, 
    setActivePlaylistId 
  } = useMusicStore();
  
  const [showNewPlaylistInput, setShowNewPlaylistInput] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');

  const menuItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'trending', label: 'Trending', icon: TrendingUp },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'library', label: 'Library', icon: Library },
    { id: 'favorites', label: 'Favorites', icon: Heart },
    { id: 'history', label: 'Recently Played', icon: History },
  ];

  const bottomItems = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleCreatePlaylist = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPlaylistName.trim()) {
      createPlaylist(newPlaylistName.trim());
      setNewPlaylistName('');
      setShowNewPlaylistInput(false);
    }
  };

  return (
    <motion.aside
      animate={{ width: isCollapsed ? 76 : 240 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className="hidden md:flex flex-col h-full glass-panel relative z-30 select-none overflow-x-hidden border-r border-brand-glassBorder/10"
    >
      {/* Top Brand Logo */}
      <div className="flex items-center justify-between p-6">
        <AnimatePresence mode="wait">
          {!isCollapsed ? (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-blue flex items-center justify-center shadow-neon-purple animate-pulse-glow">
                <Disc className="w-5 h-5 text-white animate-spin-slow" />
              </div>
              <span className="font-outfit font-bold text-lg tracking-wider bg-gradient-to-r from-brand-purple to-brand-blue bg-clip-text text-transparent">
                PulseWave X
              </span>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-purple to-brand-blue flex items-center justify-center shadow-neon-purple mx-auto"
              onClick={() => setIsCollapsed(false)}
            >
              <Disc className="w-5 h-5 text-white animate-spin-slow" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapse Button */}
        {!isCollapsed && (
          <button 
            onClick={() => setIsCollapsed(true)}
            className="p-1 rounded-md hover:bg-white/10 text-white/60 hover:text-white transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
        )}
      </div>

      {isCollapsed && (
        <button 
          onClick={() => setIsCollapsed(false)}
          className="absolute top-7 right-3 p-1 rounded-md hover:bg-white/10 text-white/60 hover:text-white transition"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      )}

      {/* Main Menu Links */}
      <div className="flex-1 px-4 py-2 space-y-6 overflow-y-auto custom-scrollbar">
        <div>
          <span className={`text-[10px] uppercase font-bold tracking-widest text-white/30 px-3 ${isCollapsed ? 'sr-only' : ''}`}>
            Discover
          </span>
          <ul className="mt-2 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActivePage(item.id)}
                    className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all relative ${
                      isActive 
                        ? 'bg-gradient-to-r from-brand-purple/10 to-brand-blue/5 text-white font-medium active-nav-glow shadow-sm' 
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-brand-purple' : ''}`} />
                    {!isCollapsed && (
                      <span className="font-sans text-sm tracking-wide">{item.label}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Playlists Section */}
        <div>
          <div className="flex items-center justify-between px-3">
            <span className={`text-[10px] uppercase font-bold tracking-widest text-white/30 ${isCollapsed ? 'sr-only' : ''}`}>
              Playlists
            </span>
            {!isCollapsed && (
              <button 
                onClick={() => setShowNewPlaylistInput(!showNewPlaylistInput)}
                className="text-white/40 hover:text-white transition"
              >
                <Plus className="w-4 h-4" />
              </button>
            )}
          </div>

          {!isCollapsed && showNewPlaylistInput && (
            <form onSubmit={handleCreatePlaylist} className="mt-2 px-3">
              <input
                type="text"
                autoFocus
                placeholder="Playlist name..."
                value={newPlaylistName}
                onChange={(e) => setNewPlaylistName(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-white/30 focus:outline-none focus:border-brand-purple"
              />
            </form>
          )}

          <ul className="mt-2 space-y-1">
            {playlists.map((playlist) => {
              const isPlaylistActive = activePage === 'playlist-detail' && useMusicStore.getState().activePlaylistId === playlist.id;
              return (
                <li key={playlist.id}>
                  <button
                    onClick={() => setActivePlaylistId(playlist.id)}
                    className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all ${
                      isPlaylistActive
                        ? 'bg-gradient-to-r from-brand-purple/10 to-brand-blue/5 text-brand-neonPurple font-medium active-nav-glow'
                        : 'text-white/60 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <ListMusic className="w-5 h-5 flex-shrink-0" />
                    {!isCollapsed && (
                      <span className="font-sans text-sm truncate tracking-wide text-left">{playlist.name}</span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      {/* Settings & Profile */}
      <div className="p-4 border-t border-brand-glassBorder/10">
        <ul className="space-y-1">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActivePage(item.id)}
                  className={`w-full flex items-center gap-4 px-3 py-3 rounded-xl transition-all ${
                    isActive 
                      ? 'bg-gradient-to-r from-brand-purple/10 to-brand-blue/5 text-white font-medium active-nav-glow' 
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-brand-purple' : ''}`} />
                  {!isCollapsed && (
                    <span className="font-sans text-sm tracking-wide">{item.label}</span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </motion.aside>
  );
};
export default Sidebar;
