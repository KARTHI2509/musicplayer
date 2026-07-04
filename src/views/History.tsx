import React from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { mockSongs } from '../data/mockMusic';
import { SongCard } from '../components/SongCard';
import { History as HistoryIcon, Trash2 } from 'lucide-react';

export const History: React.FC = () => {
  const { history } = useMusicStore();

  // Resolve history IDs to song structures, matching duplicates or ordering
  const historySongs = history
    .map(id => mockSongs.find(song => song.id === id))
    .filter((song): song is typeof mockSongs[0] => !!song);

  const clearHistory = () => {
    useMusicStore.setState({ history: [] });
  };

  return (
    <div className="space-y-6 pb-12 overflow-y-auto max-h-[calc(100vh-10rem)] pr-2 custom-scrollbar">
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-brand-glassBorder/10 pb-6">
        <div>
          <div className="flex items-center gap-2 text-brand-neonBlue font-semibold text-sm mb-1 uppercase tracking-widest">
            <HistoryIcon className="w-4 h-4" />
            Neural Logs
          </div>
          <h2 className="text-3xl md:text-4xl font-outfit font-extrabold text-white tracking-wide">
            Recently Decoded Signals
          </h2>
          <p className="text-white/40 text-sm mt-1">
            Tracking past frequencies and audial waveforms played on this device.
          </p>
        </div>

        {historySongs.length > 0 && (
          <button
            onClick={clearHistory}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-red-500/10 text-white/60 hover:text-red-400 border border-white/5 hover:border-red-500/20 text-xs font-semibold transition duration-300 w-fit"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Wipe Playback Logs
          </button>
        )}
      </div>

      {historySongs.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {historySongs.map((song, index) => (
            <SongCard key={`${song.id}-${index}`} song={song} queueContext={historySongs} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/20">
            <HistoryIcon className="w-8 h-8" />
          </div>
          <div className="max-w-sm">
            <h3 className="font-outfit font-bold text-lg text-white">Grid Logs Clear</h3>
            <p className="text-sm text-white/40 mt-1.5">
              Tracks you play will be cached here for fast retrieval. Get started by playing some songs!
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
export default History;
