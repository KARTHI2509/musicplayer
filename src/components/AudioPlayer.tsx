import React from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  Shuffle, 
  Repeat, 
  Maximize2, 
  Heart,
  Activity,
  ListMusic,
  Clock
} from 'lucide-react';
import { motion } from 'framer-motion';

export const AudioPlayer: React.FC = () => {
  const {
    currentSong,
    isPlaying,
    togglePlay,
    volume,
    setVolume,
    isMuted,
    toggleMute,
    currentTime,
    setCurrentTime,
    duration,
    nextSong,
    prevSong,
    shuffle,
    toggleShuffle,
    repeat,
    toggleRepeat,
    favorites,
    toggleFavorite,
    setIsFullscreen,
    activePage,
    setActivePage,
    playbackRate,
    setPlaybackRate,
    sleepTimerActive,
    sleepTimerTimeRemaining
  } = useMusicStore();

  if (!currentSong) return null;

  const isFavorited = favorites.includes(currentSong.id);

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(parseFloat(e.target.value));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(parseFloat(e.target.value));
    if (isMuted) toggleMute();
  };

  // Progress percentage
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <motion.div 
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="h-[90px] w-full glass-panel border-t border-brand-glassBorder/10 px-4 md:px-8 flex items-center justify-between z-40 relative"
    >
      {/* Left side: Album Art & Info */}
      <div className="flex items-center gap-4 w-1/4 min-w-[180px]">
        <div 
          onClick={() => setIsFullscreen(true)}
          className="relative w-14 h-14 rounded-lg overflow-hidden group cursor-pointer flex-shrink-0 shadow-lg shadow-black/40 hover:shadow-brand-purple/20 transition-all duration-300"
        >
          <img 
            src={currentSong.coverUrl} 
            alt={currentSong.title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            style={{
              animation: 'spin 25s linear infinite',
              animationPlayState: isPlaying ? 'running' : 'paused'
            }}
          />
          {/* Overlay glow pulse */}
          {isPlaying && (
            <div className="absolute inset-0 rounded-lg ring-2 ring-brand-purple animate-pulse-glow" />
          )}
        </div>

        <div className="overflow-hidden pr-2">
          <div className="flex items-center gap-1.5 overflow-hidden">
            <h4 
              onClick={() => setIsFullscreen(true)}
              className="font-sans font-semibold text-sm text-white truncate cursor-pointer hover:text-brand-neonPurple hover:underline transition"
            >
              {currentSong.title}
            </h4>
            {sleepTimerActive && (
              <span className="flex-shrink-0 flex items-center gap-0.5 px-1 py-0.5 rounded bg-brand-purple/20 text-brand-neonPurple text-[8px] font-bold font-mono animate-pulse">
                <Clock className="w-2.5 h-2.5" />
                <span>{Math.ceil(sleepTimerTimeRemaining / 60)}m</span>
              </span>
            )}
          </div>
          <p 
            onClick={() => {
              useMusicStore.getState().setActiveArtistId(currentSong.artist);
            }}
            className="text-xs text-white/50 truncate cursor-pointer hover:text-white transition"
          >
            {currentSong.artist}
          </p>
        </div>

        {/* Favorite Icon */}
        <button
          onClick={() => toggleFavorite(currentSong.id)}
          className="text-white/40 hover:text-white transition duration-300"
        >
          <Heart 
            className={`w-4 h-4 transition ${isFavorited ? 'fill-red-500 text-red-500 scale-125' : ''}`} 
          />
        </button>
      </div>

      {/* Center: Controls & Seekbar */}
      <div className="flex flex-col items-center gap-1.5 w-2/5 flex-grow max-w-2xl px-4">
        {/* Playback Action Buttons */}
        <div className="flex items-center gap-5">
          {/* Shuffle */}
          <button
            onClick={toggleShuffle}
            className={`text-white/60 hover:text-white transition ${shuffle ? 'text-brand-neonBlue drop-shadow-neon-blue' : ''}`}
          >
            <Shuffle className="w-4 h-4" />
          </button>

          {/* Previous */}
          <button
            onClick={prevSong}
            className="text-white/60 hover:text-white transition"
          >
            <SkipBack className="w-5 h-5 fill-current" />
          </button>

          {/* Play/Pause */}
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-white text-brand-dark flex items-center justify-center hover:scale-105 active:scale-95 shadow-md shadow-brand-purple/20 hover:shadow-brand-purple/40 hover:bg-brand-neonPurple hover:text-white transition duration-300"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-current" />
            ) : (
              <Play className="w-5 h-5 fill-current translate-x-0.5" />
            )}
          </button>

          {/* Next */}
          <button
            onClick={nextSong}
            className="text-white/60 hover:text-white transition"
          >
            <SkipForward className="w-5 h-5 fill-current" />
          </button>

          {/* Repeat */}
          <button
            onClick={toggleRepeat}
            className={`text-white/60 hover:text-white transition relative ${
              repeat !== 'none' ? 'text-brand-neonPurple drop-shadow-neon-purple' : ''
            }`}
          >
            <Repeat className="w-4 h-4" />
            {repeat === 'one' && (
              <span className="absolute -top-1 -right-1 text-[8px] bg-brand-purple rounded-full px-0.5 font-bold text-white leading-none scale-75">
                1
              </span>
            )}
          </button>

          {/* Playback Speed Rate */}
          <div className="relative group/speed flex items-center justify-center">
            <button
              className="text-white/60 hover:text-white transition text-[9px] font-mono font-bold border border-white/20 hover:border-white/40 rounded px-1.5 py-0.5"
            >
              {playbackRate}x
            </button>
            <div className="absolute bottom-full mb-2 bg-[#09090f] border border-white/10 rounded-xl p-1 shadow-2xl hidden group-hover/speed:block z-50">
              {[0.5, 0.75, 1.0, 1.25, 1.5, 2.0].map((rate) => (
                <button
                  key={rate}
                  onClick={() => setPlaybackRate(rate)}
                  className={`block w-full text-center px-2.5 py-1 text-[9px] font-mono font-bold rounded-lg hover:bg-white/5 transition ${
                    playbackRate === rate ? 'text-brand-neonPurple bg-white/5' : 'text-white/60'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Seekbar Slider */}
        <div className="w-full flex items-center gap-3">
          <span className="text-[10px] font-sans font-medium text-white/40 tracking-wider w-8 text-right">
            {formatTime(currentTime)}
          </span>
          
          <div className="flex-1 relative flex items-center group">
            {/* Custom Styled Slider */}
            <input
              type="range"
              min="0"
              max={duration || 100}
              step="0.1"
              value={currentTime}
              onChange={handleSeekChange}
              className="custom-range"
            />
            {/* Filled background progress indicator */}
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 height-[4px] bg-gradient-to-r from-brand-purple to-brand-blue rounded-full pointer-events-none group-hover:from-brand-neonPurple group-hover:to-brand-neonBlue transition-all duration-300"
              style={{ width: `${progressPercent}%`, height: '4px' }}
            />
          </div>

          <span className="text-[10px] font-sans font-medium text-white/40 tracking-wider w-8 text-left">
            {formatTime(duration)}
          </span>
        </div>
      </div>

      {/* Right side: Volume and Actions */}
      <div className="flex items-center justify-end gap-4 w-1/4 min-w-[180px]">
        {/* Toggle queue view easily */}
        <button
          onClick={() => setActivePage('library')}
          className={`text-white/60 hover:text-white transition ${activePage === 'library' ? 'text-brand-purple' : ''}`}
        >
          <ListMusic className="w-5 h-5" />
        </button>

        {/* Dynamic visualizer mode trigger */}
        <button
          onClick={() => setIsFullscreen(true)}
          className="text-white/60 hover:text-white transition animate-pulse"
        >
          <Activity className="w-5 h-5" />
        </button>

        {/* Volume controls */}
        <div className="flex items-center gap-2 group/volume max-w-[120px]">
          <button
            onClick={toggleMute}
            className="text-white/60 hover:text-white transition"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-red-400" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>

          <div className="relative flex items-center">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isMuted ? 0 : volume}
              onChange={handleVolumeChange}
              className="custom-range w-16"
            />
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 height-[4px] bg-white rounded-full pointer-events-none"
              style={{ width: `${(isMuted ? 0 : volume) * 100}%`, height: '4px' }}
            />
          </div>
        </div>

        {/* Expand full screen button */}
        <button
          onClick={() => setIsFullscreen(true)}
          className="p-1 rounded-md hover:bg-white/5 text-white/60 hover:text-white transition"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};
export default AudioPlayer;
