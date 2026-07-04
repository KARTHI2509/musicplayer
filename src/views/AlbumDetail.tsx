import React from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { mockAlbums, mockSongs } from '../data/mockMusic';
import { SongCard } from '../components/SongCard';
import { Play, Disc } from 'lucide-react';
import { motion } from 'framer-motion';

export const AlbumDetail: React.FC = () => {
  const { activeAlbumId, playSong } = useMusicStore();

  const album = mockAlbums.find(a => a.id === activeAlbumId) || mockAlbums[0];

  // Get song structures for this album
  const albumSongs = album.songs
    .map(id => mockSongs.find(s => s.id === id))
    .filter((s): s is typeof mockSongs[0] => !!s);

  const handlePlayAlbum = () => {
    if (albumSongs.length > 0) {
      playSong(albumSongs[0], albumSongs);
    }
  };

  return (
    <div className="space-y-8 pb-12 overflow-y-auto max-h-[calc(100vh-10rem)] pr-2 custom-scrollbar">
      {/* Album Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel rounded-3xl overflow-hidden relative min-h-[220px] flex flex-col justify-end p-8 border border-brand-glassBorder/10"
      >
        <div className="absolute inset-0 z-0">
          <img src={album.coverUrl} alt={album.title} className="w-full h-full object-cover opacity-20 filter blur-md" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-transparent" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-end gap-6">
          <div className="w-28 h-28 rounded-xl overflow-hidden shadow-lg border border-brand-glassBorder/20 flex-shrink-0 mx-auto md:mx-0">
            <img src={album.coverUrl} alt={album.title} className="w-full h-full object-cover" />
          </div>
          
          <div className="text-center md:text-left space-y-2 flex-grow">
            <div className="flex items-center justify-center md:justify-start gap-2 text-[10px] font-bold text-brand-neonPurple tracking-widest uppercase">
              <Disc className="w-3 h-3" />
              ALBUM REFERENCE
            </div>
            <h2 className="text-3xl md:text-4xl font-outfit font-black tracking-tight text-white">
              {album.title}
            </h2>
            <p className="text-xs text-white/55">
              By <span className="text-white hover:underline cursor-pointer" onClick={() => useMusicStore.getState().setActiveArtistId(album.artistId)}>{album.artistName}</span> • Released {album.releaseYear} • {albumSongs.length} Songs
            </p>
          </div>

          {albumSongs.length > 0 && (
            <button
              onClick={handlePlayAlbum}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-brand-blue hover:bg-brand-neonBlue text-white font-semibold text-sm shadow-lg hover:shadow-brand-blue/20 transition duration-300 w-fit mx-auto md:mx-0"
            >
              <Play className="w-4 h-4 fill-current" />
              Play Album
            </button>
          )}
        </div>
      </motion.div>

      {/* Album Tracks */}
      <section className="space-y-4">
        <h3 className="font-outfit font-bold text-lg text-white">Album Tracks</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {albumSongs.map((song) => (
            <SongCard key={song.id} song={song} queueContext={albumSongs} />
          ))}
        </div>
      </section>
    </div>
  );
};
export default AlbumDetail;
