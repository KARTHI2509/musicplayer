import React, { useState } from 'react';
import type { Song } from '../data/mockMusic';
import { useMusicStore } from '../store/useMusicStore';
import { Play, Pause, Heart, MoreVertical, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface SongCardProps {
  song: Song;
  queueContext?: Song[];
}

export const SongCard: React.FC<SongCardProps> = ({ song, queueContext = [song] }) => {
  const { 
    currentSong, 
    isPlaying, 
    playSong, 
    togglePlay, 
    favorites, 
    toggleFavorite,
    playlists,
    addSongToPlaylist,
    removeSongFromPlaylist
  } = useMusicStore();

  const [showDropdown, setShowDropdown] = useState(false);
  const isCurrent = currentSong?.id === song.id;
  const isFavorited = favorites.includes(song.id);

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isCurrent) {
      togglePlay();
    } else {
      playSong(song, queueContext);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ type: 'spring', stiffness: 200, damping: 22 }}
      className={`glass-panel-interactive p-4 rounded-2xl flex flex-col gap-3 group relative cursor-pointer ${
        isCurrent ? 'bg-gradient-to-b from-brand-purple/10 to-brand-blue/5 border-brand-purple/35 shadow-neon-purple' : ''
      }`}
      onClick={handlePlayClick}
    >
      {/* Cover Image Wrapper */}
      <div className="relative aspect-square w-full rounded-xl overflow-hidden shadow-md shadow-black/35">
        <img 
          src={song.coverUrl} 
          alt={song.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        
        {/* Play overlay button */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button
            onClick={handlePlayClick}
            className="w-12 h-12 rounded-full bg-white text-brand-dark flex items-center justify-center transform scale-75 group-hover:scale-100 transition-all duration-300 hover:bg-brand-neonPurple hover:text-white hover:shadow-lg hover:shadow-brand-purple/35"
          >
            {isCurrent && isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current translate-x-0.5" />
            )}
          </button>
        </div>

        {/* Playing anim indicator */}
        {isCurrent && isPlaying && (
          <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-black/60 backdrop-blur-md flex gap-0.5 items-end h-5">
            <span className="w-0.5 bg-brand-neonPurple rounded-full animate-[bounce_0.8s_infinite] h-3" />
            <span className="w-0.5 bg-brand-neonPurple rounded-full animate-[bounce_0.6s_infinite_0.15s] h-4" />
            <span className="w-0.5 bg-brand-neonPurple rounded-full animate-[bounce_0.7s_infinite_0.3s] h-2.5" />
            <span className="w-0.5 bg-brand-neonPurple rounded-full animate-[bounce_0.9s_infinite_0.05s] h-3.5" />
          </div>
        )}
      </div>

      {/* Info details */}
      <div className="flex justify-between items-start">
        <div className="overflow-hidden pr-2">
          <h5 className={`font-outfit font-semibold text-sm truncate ${isCurrent ? 'text-brand-neonPurple' : 'text-white'}`}>
            {song.title}
          </h5>
          <p 
            onClick={(e) => {
              e.stopPropagation();
              useMusicStore.getState().setActiveArtistId(song.artist);
            }}
            className="text-xs text-white/50 truncate hover:text-white hover:underline transition mt-0.5"
          >
            {song.artist}
          </p>
        </div>

        {/* Secondary options dropdown */}
        <div className="relative">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowDropdown(!showDropdown);
            }}
            className="text-white/40 hover:text-white p-1 rounded hover:bg-white/5 transition"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          <AnimatePresence>
            {showDropdown && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowDropdown(false);
                  }}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  className="absolute right-0 mt-1.5 w-48 rounded-xl bg-[#0f0f18] border border-white/10 p-1.5 shadow-xl z-50 overflow-hidden"
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(song.id);
                      setShowDropdown(false);
                    }}
                    className="w-full flex items-center gap-2 px-2.5 py-2 text-xs text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFavorited ? 'fill-red-500 text-red-500' : ''}`} />
                    {isFavorited ? 'Unfavorite' : 'Favorite'}
                  </button>

                  <div className="border-t border-white/5 my-1.5" />
                  
                  {/* Playlist sub-options */}
                  <span className="block px-2.5 py-1 text-[9px] uppercase tracking-wider font-bold text-white/30">
                    Add to Playlist
                  </span>
                  
                  {playlists.map((playlist) => {
                    const hasSong = playlist.songIds.includes(song.id);
                    return (
                      <button
                        key={playlist.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (hasSong) {
                            removeSongFromPlaylist(playlist.id, song.id);
                          } else {
                            addSongToPlaylist(playlist.id, song.id);
                          }
                          setShowDropdown(false);
                        }}
                        className="w-full flex items-center justify-between px-2.5 py-2 text-xs text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition"
                      >
                        <span className="truncate">{playlist.name}</span>
                        {hasSong ? (
                          <Trash2 className="w-3.5 h-3.5 text-red-400" />
                        ) : (
                          <Plus className="w-3.5 h-3.5 text-white/40" />
                        )}
                      </button>
                    );
                  })}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
};
export default SongCard;
