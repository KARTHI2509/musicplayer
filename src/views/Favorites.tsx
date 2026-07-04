import React from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { mockSongs } from '../data/mockMusic';
import { SongCard } from '../components/SongCard';
import { Heart, Play } from 'lucide-react';

export const Favorites: React.FC = () => {
  const { favorites, playSong } = useMusicStore();

  const favoriteSongs = mockSongs.filter(song => favorites.includes(song.id));

  const playAllFavorites = () => {
    if (favoriteSongs.length > 0) {
      playSong(favoriteSongs[0], favoriteSongs);
    }
  };

  return (
    <div className="space-y-6 pb-12 overflow-y-auto max-h-[calc(100vh-10rem)] pr-2 custom-scrollbar">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-brand-glassBorder/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-red-500 font-semibold text-sm mb-1 uppercase tracking-widest">
            <Heart className="w-4 h-4 fill-current text-red-500 animate-pulse" />
            Neural Favorites
          </div>
          <h2 className="text-3xl md:text-4xl font-outfit font-extrabold text-white tracking-wide">
            Your Liked Soundwaves
          </h2>
          <p className="text-white/40 text-sm mt-1">
            Tracks synced to your core emotional signature files.
          </p>
        </div>

        {favoriteSongs.length > 0 && (
          <button
            onClick={playAllFavorites}
            className="flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-400 hover:to-pink-400 text-white font-semibold text-sm shadow-lg hover:shadow-red-500/25 transition duration-300 w-fit"
          >
            <Play className="w-4 h-4 fill-current" />
            Play Favorites
          </button>
        )}
      </div>

      {favoriteSongs.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {favoriteSongs.map((song) => (
            <SongCard key={song.id} song={song} queueContext={favoriteSongs} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/20">
            <Heart className="w-8 h-8" />
          </div>
          <div className="max-w-sm">
            <h3 className="font-outfit font-bold text-lg text-white">No Favorites Yet</h3>
            <p className="text-sm text-white/40 mt-1.5">
              Click the heart icon on any track to add it to your custom favorites collection.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
export default Favorites;
