import React from 'react';
import { useMusicStore } from './store/useMusicStore';
import { useKeyboard } from './hooks/useKeyboard';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { AudioPlayer } from './components/AudioPlayer';
import { AudioEngine } from './components/AudioEngine';
import { ParticleBg } from './components/ParticleBg';
import { ExpandedPlayer } from './components/ExpandedPlayer';

// Content Views
import { Home } from './views/Home';
import { Trending } from './views/Trending';
import { Search } from './views/Search';
import { Library } from './views/Library';
import { Favorites } from './views/Favorites';
import { History } from './views/History';
import { Profile } from './views/Profile';
import { Settings } from './views/Settings';
import { ArtistDetail } from './views/ArtistDetail';
import { AlbumDetail } from './views/AlbumDetail';
import { PlaylistDetail } from './views/PlaylistDetail';

// Mobile Navigation Icons
import { Home as HomeIcon, TrendingUp, Search as SearchIcon, Library as LibraryIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const App: React.FC = () => {
  // Bind media hotkeys
  useKeyboard();

  const { activePage, setActivePage } = useMusicStore();

  // Render correct active view
  const renderView = () => {
    switch (activePage) {
      case 'home':
        return <Home />;
      case 'trending':
        return <Trending />;
      case 'search':
        return <Search />;
      case 'library':
        return <Library />;
      case 'favorites':
        return <Favorites />;
      case 'history':
        return <History />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <Settings />;
      case 'artist-detail':
        return <ArtistDetail />;
      case 'album-detail':
        return <AlbumDetail />;
      case 'playlist-detail':
        return <PlaylistDetail />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#050508] text-white flex flex-col font-sans select-none antialiased">
      {/* Real-time beat particle canvas */}
      <ParticleBg />

      {/* Audio logic controller */}
      <AudioEngine />

      {/* Main Grid Wrapper */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Collapsible Sidebar (Desktop) */}
        <Sidebar />

        {/* Content Shell */}
        <div className="flex-1 flex flex-col overflow-hidden relative z-10">
          {/* Header Bar */}
          <Header />

          {/* Immersive view wrapper */}
          <main className="flex-1 overflow-x-hidden p-6 md:p-8 relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 15, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -15, filter: 'blur(8px)' }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="w-full h-full"
              >
                {renderView()}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Responsive bottom navigation bar (Mobile only) */}
      <nav className="md:hidden flex items-center justify-around h-14 bg-[#050508]/85 backdrop-blur-lg border-t border-brand-glassBorder/10 relative z-30 pb-safe">
        {[
          { id: 'home', label: 'Home', icon: HomeIcon },
          { id: 'trending', label: 'Trending', icon: TrendingUp },
          { id: 'search', label: 'Search', icon: SearchIcon },
          { id: 'library', label: 'Library', icon: LibraryIcon }
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id || 
            (item.id === 'library' && ['favorites', 'history', 'playlist-detail'].includes(activePage));
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`flex flex-col items-center gap-1 text-[10px] font-medium transition duration-300 ${
                isActive ? 'text-brand-neonPurple' : 'text-white/40'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Global Bottom Floating Player bar */}
      <AudioPlayer />

      {/* Fullscreen Lyrics and visualizer display */}
      <ExpandedPlayer />
    </div>
  );
};
export default App;
