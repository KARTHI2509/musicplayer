import React from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { mockArtists, mockSongs } from '../data/mockMusic';
import { SongCard } from '../components/SongCard';
import { Play, Sparkles, User } from 'lucide-react';
import { motion } from 'framer-motion';

export const ArtistDetail: React.FC = () => {
  const { activeArtistId, playSong } = useMusicStore();

  // Find active artist from data (fallback if matching name)
  const artist = mockArtists.find(
    (a) => a.id === activeArtistId || a.name.toLowerCase() === activeArtistId?.toLowerCase()
  ) || mockArtists[0];

  const artistSongs = mockSongs.filter(
    (s) => s.artist.toLowerCase() === artist.name.toLowerCase()
  );

  const handlePlayArtist = () => {
    if (artistSongs.length > 0) {
      playSong(artistSongs[0], artistSongs);
    }
  };

  return (
    <div className="space-y-8 pb-12 overflow-y-auto max-h-[calc(100vh-10rem)] pr-2 custom-scrollbar">
      {/* Artist Hero Header */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel rounded-3xl overflow-hidden relative min-h-[220px] flex flex-col justify-end p-8 border border-brand-glassBorder/10"
      >
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <img src={artist.avatarUrl} alt={artist.name} className="w-full h-full object-cover object-top opacity-20 filter blur-md" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-transparent" />
        </div>

        {/* Info detail */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-end gap-6">
          <div className="w-28 h-28 rounded-full overflow-hidden shadow-lg border border-brand-glassBorder/20 flex-shrink-0 mx-auto md:mx-0">
            <img src={artist.avatarUrl} alt={artist.name} className="w-full h-full object-cover" />
          </div>
          
          <div className="text-center md:text-left space-y-2 flex-grow">
            <div className="flex items-center justify-center md:justify-start gap-2 text-[10px] font-bold text-brand-neonBlue tracking-widest uppercase">
              <User className="w-3 h-3" />
              VERIFIED ARTIST PROFILE
            </div>
            <h2 className="text-3xl md:text-5xl font-outfit font-black tracking-tight text-white">
              {artist.name}
            </h2>
            <p className="text-xs text-white/55">
              {artist.followers.toLocaleString()} monthly listeners • Genres: {artist.genres.join(', ')}
            </p>
          </div>

          {artistSongs.length > 0 && (
            <button
              onClick={handlePlayArtist}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-brand-purple hover:bg-brand-neonPurple text-white font-semibold text-sm shadow-lg hover:shadow-brand-purple/20 transition duration-300 w-fit mx-auto md:mx-0"
            >
              <Play className="w-4 h-4 fill-current" />
              Play Artist Discography
            </button>
          )}
        </div>
      </motion.div>

      {/* Biography */}
      <section className="glass-panel p-6 rounded-2xl border border-brand-glassBorder/10">
        <h3 className="font-outfit font-bold text-base text-white border-b border-white/5 pb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-brand-neonBlue" />
          Biography
        </h3>
        <p className="text-sm text-white/60 leading-relaxed mt-3">
          {artist.bio}
        </p>
      </section>

      {/* Tracks list */}
      <section className="space-y-4">
        <h3 className="font-outfit font-bold text-lg text-white">Popular Tracks</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {artistSongs.map((song) => (
            <SongCard key={song.id} song={song} queueContext={artistSongs} />
          ))}
        </div>
      </section>
    </div>
  );
};
export default ArtistDetail;
