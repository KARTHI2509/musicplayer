import React from 'react';
import { mockSongs, mockAlbums } from '../data/mockMusic';
import { SongCard } from '../components/SongCard';
import { useMusicStore } from '../store/useMusicStore';
import { Play, Sparkles, Disc } from 'lucide-react';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  const { playSong } = useMusicStore();
  
  // Choose song 1 as featured
  const featuredSong = mockSongs[0];

  const handlePlayFeatured = () => {
    playSong(featuredSong, mockSongs);
  };

  return (
    <div className="space-y-8 pb-12 overflow-y-auto max-h-[calc(100vh-10rem)] pr-2 custom-scrollbar">
      {/* Featured Banner */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="relative h-[280px] rounded-3xl overflow-hidden glass-panel border border-brand-glassBorder/10 group cursor-pointer"
        onClick={handlePlayFeatured}
      >
        {/* Background artwork */}
        <div className="absolute inset-0 z-0">
          <img 
            src={featuredSong.coverUrl} 
            alt={featuredSong.title}
            className="w-full h-full object-cover object-center filter blur-md opacity-30 scale-105 group-hover:scale-110 transition duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent" />
        </div>

        {/* Foreground Info */}
        <div className="absolute inset-0 z-10 flex flex-col justify-end p-8 md:p-10 gap-4">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/20 border border-brand-purple/30 text-brand-neonPurple text-xs font-semibold w-fit tracking-wide animate-pulse">
            <Sparkles className="w-3.5 h-3.5" />
            FEATURED TRACK
          </div>
          
          <div>
            <h2 className="text-3xl md:text-5xl font-outfit font-black tracking-tight text-white mb-2 group-hover:text-brand-neonPurple transition">
              {featuredSong.title}
            </h2>
            <p className="text-white/60 font-sans text-sm md:text-base">
              Latest release from <span className="text-white font-semibold">{featuredSong.artist}</span> • Album: {featuredSong.album}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePlayFeatured();
              }}
              className="flex items-center gap-3 px-6 py-3 rounded-full bg-white text-brand-dark hover:bg-brand-neonPurple hover:text-white font-semibold text-sm shadow-lg hover:shadow-brand-purple/35 transition duration-300"
            >
              <Play className="w-4 h-4 fill-current" />
              Play Track
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                useMusicStore.getState().setActiveAlbumId("neon-genesis");
              }}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/10 font-semibold text-sm transition"
            >
              <Disc className="w-4 h-4" />
              View Album
            </button>
          </div>
        </div>
      </motion.div>

      {/* Recommended Songs Row */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-6 bg-brand-purple rounded-full" />
          <h3 className="text-xl font-outfit font-bold tracking-wide">Recommended for You</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {mockSongs.slice(0, 4).map((song) => (
            <SongCard key={song.id} song={song} queueContext={mockSongs} />
          ))}
        </div>
      </section>

      {/* Featured Albums Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-6 bg-brand-blue rounded-full" />
          <h3 className="text-xl font-outfit font-bold tracking-wide">Featured Albums</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockAlbums.map((album) => (
            <motion.div
              key={album.id}
              whileHover={{ y: -5 }}
              onClick={() => useMusicStore.getState().setActiveAlbumId(album.id)}
              className="glass-panel-interactive p-5 rounded-2xl flex items-center gap-5 cursor-pointer relative overflow-hidden"
            >
              <div className="w-20 h-20 rounded-xl overflow-hidden shadow-lg shadow-black/40 flex-shrink-0">
                <img src={album.coverUrl} alt={album.title} className="w-full h-full object-cover" />
              </div>
              <div className="overflow-hidden">
                <h4 className="font-outfit font-bold text-base text-white truncate hover:text-brand-neonBlue transition">
                  {album.title}
                </h4>
                <p className="text-xs text-white/50 truncate mt-1">
                  Artist: {album.artistName}
                </p>
                <span className="text-[10px] text-brand-neonPurple font-bold tracking-wider uppercase block mt-2">
                  {album.releaseYear} • {album.songs.length} Tracks
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Now Preview */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 bg-pink-500 rounded-full" />
            <h3 className="text-xl font-outfit font-bold tracking-wide">Hot & Trending</h3>
          </div>
          <button 
            onClick={() => useMusicStore.getState().setActivePage('trending')}
            className="text-xs text-brand-neonPurple hover:underline"
          >
            See all
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {mockSongs.filter(s => s.trending).slice(0, 4).map((song) => (
            <SongCard key={song.id} song={song} queueContext={mockSongs} />
          ))}
        </div>
      </section>
    </div>
  );
};
export default Home;
