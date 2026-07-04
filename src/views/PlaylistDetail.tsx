import React from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { mockSongs } from '../data/mockMusic';
import { SongCard } from '../components/SongCard';
import { Play, ListMusic, Trash2, Plus, Music } from 'lucide-react';
import { motion } from 'framer-motion';

export const PlaylistDetail: React.FC = () => {
  const { 
    activePlaylistId, 
    playlists, 
    deletePlaylist, 
    playSong,
    addSongToPlaylist,
    setActivePage
  } = useMusicStore();

  const playlist = playlists.find(p => p.id === activePlaylistId);

  if (!playlist) {
    return (
      <div className="text-center py-20">
        <p className="text-white/40">Playlist not found.</p>
        <button 
          onClick={() => setActivePage('library')}
          className="mt-4 bg-brand-purple px-4 py-2 rounded-xl text-xs font-semibold"
        >
          Back to Library
        </button>
      </div>
    );
  }

  // Get song structures for this playlist
  const playlistSongs = playlist.songIds
    .map(id => mockSongs.find(s => s.id === id))
    .filter((s): s is typeof mockSongs[0] => !!s);

  // Recommendations: songs NOT in this playlist
  const recommendations = mockSongs.filter(song => !playlist.songIds.includes(song.id)).slice(0, 3);

  const handlePlayPlaylist = () => {
    if (playlistSongs.length > 0) {
      playSong(playlistSongs[0], playlistSongs);
    }
  };

  const handleDelete = () => {
    deletePlaylist(playlist.id);
    setActivePage('library');
  };

  return (
    <div className="space-y-8 pb-12 overflow-y-auto max-h-[calc(100vh-10rem)] pr-2 custom-scrollbar">
      {/* Playlist Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-panel rounded-3xl overflow-hidden relative min-h-[220px] flex flex-col justify-end p-8 border border-brand-glassBorder/10"
      >
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-purple/20 to-brand-blue/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-transparent" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col md:flex-row md:items-end gap-6">
            <div className="w-28 h-28 rounded-xl bg-gradient-to-tr from-brand-purple to-brand-blue flex items-center justify-center text-white shadow-lg shadow-black/40 flex-shrink-0 mx-auto md:mx-0">
              <ListMusic className="w-14 h-14" />
            </div>
            
            <div className="text-center md:text-left space-y-2">
              <div className="flex items-center justify-center md:justify-start gap-2 text-[10px] font-bold text-brand-neonBlue tracking-widest uppercase">
                <Music className="w-3 h-3" />
                PLAYLIST FILE
              </div>
              <h2 className="text-3xl md:text-4xl font-outfit font-black tracking-tight text-white">
                {playlist.name}
              </h2>
              <p className="text-xs text-white/55">
                Created custom compilation • {playlistSongs.length} Songs
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center">
            {playlistSongs.length > 0 && (
              <button
                onClick={handlePlayPlaylist}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-brand-purple hover:bg-brand-neonPurple text-white font-semibold text-sm shadow-lg hover:shadow-brand-purple/20 transition duration-300 w-fit"
              >
                <Play className="w-4 h-4 fill-current" />
                Play compilation
              </button>
            )}

            <button
              onClick={handleDelete}
              className="flex items-center gap-2 px-4 py-3 rounded-full bg-white/5 hover:bg-red-500/10 text-white/60 hover:text-red-400 border border-white/5 hover:border-red-500/20 text-xs font-semibold transition duration-300 w-fit"
            >
              <Trash2 className="w-4 h-4" />
              Delete Playlist
            </button>
          </div>
        </div>
      </motion.div>

      {/* Playlist Songs list */}
      <section className="space-y-4">
        <h3 className="font-outfit font-bold text-lg text-white">Playlist Tracks</h3>
        {playlistSongs.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {playlistSongs.map((song) => (
              <SongCard key={song.id} song={song} queueContext={playlistSongs} />
            ))}
          </div>
        ) : (
          <div className="glass-panel p-10 rounded-2xl border border-brand-glassBorder/10 text-center">
            <p className="text-sm text-white/40">This playlist is empty. Add songs using the options dropdown on any song card, or select recommended tracks below.</p>
          </div>
        )}
      </section>

      {/* Recommended Songs addition */}
      {recommendations.length > 0 && (
        <section className="space-y-4">
          <h3 className="font-outfit font-bold text-lg text-white">Add Recommendations</h3>
          <div className="glass-panel rounded-2xl p-4 divide-y divide-white/5 border border-brand-glassBorder/10">
            {recommendations.map((song) => (
              <div 
                key={song.id} 
                className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
              >
                <div className="flex items-center gap-3">
                  <img src={song.coverUrl} alt={song.title} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-white">{song.title}</h4>
                    <p className="text-xs text-white/50">{song.artist}</p>
                  </div>
                </div>

                <button
                  onClick={() => addSongToPlaylist(playlist.id, song.id)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-purple/10 hover:bg-brand-purple text-brand-neonPurple hover:text-white text-xs font-semibold transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add to Playlist
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
export default PlaylistDetail;
