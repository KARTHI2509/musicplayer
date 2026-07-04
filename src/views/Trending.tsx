import React from 'react';
import { mockSongs } from '../data/mockMusic';
import { SongCard } from '../components/SongCard';
import { useMusicStore } from '../store/useMusicStore';
import { TrendingUp, Play } from 'lucide-react';

export const Trending: React.FC = () => {
  const { playSong } = useMusicStore();
  const trendingSongs = mockSongs.filter(s => s.trending);

  const playAllTrending = () => {
    if (trendingSongs.length > 0) {
      playSong(trendingSongs[0], trendingSongs);
    }
  };

  return (
    <div className="space-y-6 pb-12 overflow-y-auto max-h-[calc(100vh-10rem)] pr-2 custom-scrollbar">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-brand-glassBorder/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-brand-neonBlue font-semibold text-sm mb-1 uppercase tracking-widest">
            <TrendingUp className="w-4 h-4 animate-bounce" />
            Top Charts
          </div>
          <h2 className="text-3xl md:text-4xl font-outfit font-extrabold text-white tracking-wide">
            Trending Across the Grid
          </h2>
          <p className="text-white/40 text-sm mt-1">
            Real-time cyber statistics calculated from neural feedback nodes.
          </p>
        </div>

        <button
          onClick={playAllTrending}
          className="flex items-center gap-2 px-5 py-3 rounded-full bg-brand-blue hover:bg-brand-neonBlue text-white font-semibold text-sm shadow-lg hover:shadow-brand-blue/30 transition duration-300 w-fit"
        >
          <Play className="w-4 h-4 fill-current" />
          Play All Trending
        </button>
      </div>

      {/* Grid of Trending Songs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {trendingSongs.map((song, idx) => (
          <div key={song.id} className="relative group">
            {/* Play Rank Badge */}
            <div className="absolute top-2 left-2 z-10 w-7 h-7 rounded-full bg-black/80 backdrop-blur-md border border-white/10 flex items-center justify-center font-outfit font-black text-xs text-white/90 shadow">
              #{idx + 1}
            </div>
            <SongCard song={song} queueContext={trendingSongs} />
          </div>
        ))}
      </div>
    </div>
  );
};
export default Trending;
