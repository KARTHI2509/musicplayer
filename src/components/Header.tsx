import React from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { Search, ChevronLeft, ChevronRight, User, Bell } from 'lucide-react';

export const Header: React.FC = () => {
  const { searchQuery, setSearchQuery, activePage, setActivePage } = useMusicStore();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (activePage !== 'search') {
      setActivePage('search');
    }
  };

  return (
    <header className="h-16 flex items-center justify-between px-6 bg-[#050508]/40 backdrop-blur-md border-b border-brand-glassBorder/10 sticky top-0 z-20">
      {/* Navigation Controls */}
      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-2">
          <button 
            onClick={() => setActivePage('home')}
            className="p-1.5 rounded-full bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            disabled
            className="p-1.5 rounded-full bg-white/5 text-white/20 cursor-not-allowed"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Page Title display (only if not searching) */}
        <h1 className="text-lg font-outfit font-semibold tracking-wide text-white capitalize hidden lg:block">
          {activePage.replace('-detail', '').replace('-', ' ')}
        </h1>
      </div>

      {/* Center Search Bar */}
      <div className="flex-1 max-w-md mx-6">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 absolute left-3.5 text-white/40 pointer-events-none" />
          <input
            type="text"
            placeholder="Search songs, artists, albums, or lyrics..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full bg-white/5 hover:bg-white/10 focus:bg-white/10 border border-white/5 focus:border-brand-purple/40 rounded-full py-2 pl-11 pr-4 text-sm text-white placeholder-white/40 focus:outline-none focus:ring-1 focus:ring-brand-purple/20 transition-all duration-300 shadow-inner"
          />
        </div>
      </div>

      {/* User Actions */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative p-2 rounded-full bg-white/5 hover:bg-white/10 transition text-white/75 hover:text-white">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-purple animate-pulse" />
        </button>

        {/* Profile Shortcut */}
        <button
          onClick={() => setActivePage('profile')}
          className="flex items-center gap-2 p-1.5 pr-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/5 transition duration-300"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-brand-purple to-brand-blue flex items-center justify-center text-xs font-semibold text-white shadow-neon-purple overflow-hidden">
            <User className="w-4 h-4" />
          </div>
          <span className="text-xs font-medium text-white/80 hidden sm:inline">Karthik</span>
        </button>
      </div>
    </header>
  );
};
export default Header;
