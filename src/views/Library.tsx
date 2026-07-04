import React, { useState } from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { mockSongs } from '../data/mockMusic';
import { SongCard } from '../components/SongCard';
import { ListMusic, Plus, Music, Disc } from 'lucide-react';
import { motion } from 'framer-motion';

export const Library: React.FC = () => {
  const { 
    queue, 
    currentIndex, 
    playSong, 
    playlists, 
    createPlaylist, 
    setActivePlaylistId 
  } = useMusicStore();

  const [showInput, setShowInput] = useState(false);
  const [name, setName] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      createPlaylist(name.trim());
      setName('');
      setShowInput(false);
    }
  };

  return (
    <div className="space-y-8 pb-12 overflow-y-auto max-h-[calc(100vh-10rem)] pr-2 custom-scrollbar">
      {/* Page Title */}
      <div>
        <h2 className="text-3xl font-outfit font-black text-white tracking-wide">
          Your Media Library
        </h2>
        <p className="text-white/40 text-sm mt-1">
          Access all songs, custom playlists, and current playing queue.
        </p>
      </div>

      {/* Grid: Playlists & Queue side-by-side */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Playlists column */}
        <div className="lg:col-span-1 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <ListMusic className="w-5 h-5 text-brand-purple" />
              <h3 className="font-outfit font-bold text-lg">Playlists</h3>
            </div>
            <button
              onClick={() => setShowInput(!showInput)}
              className="p-1 rounded bg-white/5 hover:bg-white/10 text-white/80 transition"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {showInput && (
            <form onSubmit={handleCreate} className="flex gap-2">
              <input
                type="text"
                autoFocus
                placeholder="New playlist name..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-purple"
              />
              <button 
                type="submit" 
                className="bg-brand-purple text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-brand-neonPurple transition"
              >
                Create
              </button>
            </form>
          )}

          <div className="space-y-3">
            {playlists.map((p) => (
              <motion.div
                key={p.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setActivePlaylistId(p.id)}
                className="glass-panel p-4 rounded-xl flex items-center justify-between cursor-pointer border border-brand-glassBorder/10 hover:border-brand-purple/30 transition duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-purple/10 flex items-center justify-center text-brand-neonPurple">
                    <ListMusic className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-white">{p.name}</h4>
                    <p className="text-xs text-white/40 mt-0.5">{p.songIds.length} songs</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Current queue column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <div className="flex items-center gap-2">
              <Disc className="w-5 h-5 text-brand-blue" />
              <h3 className="font-outfit font-bold text-lg">Active Playback Queue</h3>
            </div>
            <span className="text-xs text-white/40">{queue.length} songs in queue</span>
          </div>

          <div className="glass-panel rounded-2xl p-4 divide-y divide-white/5 space-y-1.5 max-h-[400px] overflow-y-auto custom-scrollbar border border-brand-glassBorder/10">
            {queue.map((song, index) => {
              const isActive = index === currentIndex;
              return (
                <div
                  key={`${song.id}-${index}`}
                  onClick={() => playSong(song, queue)}
                  className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer hover:bg-white/5 transition duration-300 ${
                    isActive ? 'bg-gradient-to-r from-brand-purple/10 to-transparent border border-brand-purple/20' : ''
                  }`}
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <span className={`text-xs font-outfit w-4 text-center ${isActive ? 'text-brand-purple font-black' : 'text-white/30'}`}>
                      {isActive ? '▶' : index + 1}
                    </span>
                    <img src={song.coverUrl} alt={song.title} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                    <div className="overflow-hidden">
                      <h4 className={`text-sm font-semibold truncate ${isActive ? 'text-brand-neonPurple' : 'text-white'}`}>
                        {song.title}
                      </h4>
                      <p className="text-xs text-white/50 truncate mt-0.5">{song.artist}</p>
                    </div>
                  </div>
                  <span className="text-xs text-white/35 font-mono pr-2">
                    {Math.floor(song.duration / 60)}:{(song.duration % 60) < 10 ? '0' : ''}{song.duration % 60}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Catalog view */}
      <section className="space-y-4 pt-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <Music className="w-5 h-5 text-pink-500" />
          <h3 className="font-outfit font-bold text-lg">All Music Catalog</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {mockSongs.map((song) => (
            <SongCard key={song.id} song={song} queueContext={mockSongs} />
          ))}
        </div>
      </section>
    </div>
  );
};
export default Library;
