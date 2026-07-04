import React, { useEffect, useRef, useState } from 'react';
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
  ChevronDown, 
  Heart,
  Music,
  Activity,
  Sliders,
  ListMusic
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FloatingNotes: React.FC<{ isPlaying: boolean }> = ({ isPlaying }) => {
  const [notes, setNotes] = useState<{ id: number; left: number; delay: number; scale: number }[]>([]);

  useEffect(() => {
    if (!isPlaying) {
      setNotes([]);
      return;
    }

    const items = Array.from({ length: 8 }).map((_, i) => ({
      id: i,
      left: Math.random() * 80 + 10,
      delay: Math.random() * 4,
      scale: Math.random() * 0.4 + 0.6
    }));
    setNotes(items);
  }, [isPlaying]);

  if (!isPlaying) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
      {notes.map((note) => (
        <div
          key={note.id}
          className="absolute bottom-[10%]"
          style={{
            left: `${note.left}%`,
            transform: `scale(${note.scale})`,
          }}
        >
          <span
            className="block text-brand-neonPurple/30"
            style={{
              animation: 'float-note 5s ease-in-out infinite',
              animationDelay: `${note.delay}s`,
            }}
          >
            <Music className="w-5 h-5" />
          </span>
        </div>
      ))}
    </div>
  );
};

export const ExpandedPlayer: React.FC = () => {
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
    isFullscreen,
    setIsFullscreen,
    analyserNode,
    visualizerMode,
    setVisualizerMode,
    queue
  } = useMusicStore();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const lyricsContainerRef = useRef<HTMLDivElement | null>(null);
  const activeLyricRef = useRef<HTMLParagraphElement | null>(null);
  const animationFrameId = useRef<number | null>(null);
  const [showQueueInFullscreen, setShowQueueInFullscreen] = useState(false);

  const isFavorited = currentSong ? favorites.includes(currentSong.id) : false;

  const formatTime = (secs: number) => {
    if (isNaN(secs)) return '0:00';
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTime(parseFloat(e.target.value));
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  // Active lyric highlighting logic
  const activeLyricIndex = currentSong 
    ? currentSong.lyrics.findIndex((line, idx) => {
        const nextLine = currentSong.lyrics[idx + 1];
        return currentTime >= line.time && (!nextLine || currentTime < nextLine.time);
      })
    : -1;

  // Scroll active lyric line to center
  useEffect(() => {
    if (activeLyricRef.current) {
      activeLyricRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeLyricIndex]);

  // Audio Visualizer Canvas Loop
  useEffect(() => {
    if (!isFullscreen || !canvasRef.current || !analyserNode) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 400);

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || 400;
      height = canvas.height = canvas.parentElement?.clientHeight || 400;
    };
    window.addEventListener('resize', handleResize);

    analyserNode.fftSize = 256;
    const bufferLength = analyserNode.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!isPlaying) {
        // Draw static state when audio is paused
        if (visualizerMode === 'bars') {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
          ctx.fillRect(0, height - 2, width, 2);
        } else if (visualizerMode === 'ring') {
          const centerX = width / 2;
          const centerY = height / 2;
          const baseRadius = Math.min(width, height) * 0.22;
          ctx.beginPath();
          ctx.arc(centerX, centerY, baseRadius, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(139, 92, 246, 0.25)';
          ctx.lineWidth = 1.5;
          ctx.stroke();
        } else if (visualizerMode === 'retro') {
          ctx.beginPath();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = 'rgba(139, 92, 246, 0.2)';
          ctx.moveTo(0, height / 2);
          ctx.lineTo(width, height / 2);
          ctx.stroke();
        }
        return;
      }

      analyserNode.getByteFrequencyData(dataArray);

      if (visualizerMode === 'bars') {
        // Draw Vertical Equalizer Bars
        const barWidth = (width / bufferLength) * 1.5;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const percent = dataArray[i] / 255;
          const barHeight = percent * (height * 0.7);

          const gradient = ctx.createLinearGradient(0, height, 0, height - barHeight);
          gradient.addColorStop(0, 'rgba(59, 130, 246, 0.2)'); // blue
          gradient.addColorStop(0.5, 'rgba(139, 92, 246, 0.6)'); // purple
          gradient.addColorStop(1, 'rgba(167, 139, 250, 0.9)'); // neon purple

          ctx.fillStyle = gradient;
          ctx.fillRect(x, height - barHeight, barWidth - 4, barHeight);

          x += barWidth;
        }
      } else if (visualizerMode === 'ring') {
        // Draw Pulse Ring around central cover coordinates
        const centerX = width / 2;
        const centerY = height / 2;
        const baseRadius = Math.min(width, height) * 0.22;

        let sum = 0;
        for (let i = 0; i < bufferLength; i++) {
          sum += dataArray[i];
        }
        const avgFreq = sum / bufferLength;
        const pulse = (avgFreq / 255) * 20;

        // Draw outer particles glow
        ctx.beginPath();
        ctx.arc(centerX, centerY, baseRadius + pulse, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(167, 139, 250, ${0.1 + (avgFreq / 255) * 0.4})`;
        ctx.lineWidth = 8;
        ctx.stroke();

        // Draw frequency bands circular spectrum
        const numPoints = 80;
        ctx.beginPath();
        for (let i = 0; i < numPoints; i++) {
          const angle = (i / numPoints) * Math.PI * 2;
          const dataIndex = Math.floor((i / numPoints) * bufferLength);
          const val = (dataArray[dataIndex] / 255) * 45;
          const r = baseRadius + val;
          const x = centerX + Math.cos(angle) * r;
          const y = centerY + Math.sin(angle) * r;

          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.closePath();
        const ringGrad = ctx.createRadialGradient(centerX, centerY, baseRadius, centerX, centerY, baseRadius + 45);
        ringGrad.addColorStop(0, 'rgba(139, 92, 246, 0.4)');
        ringGrad.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.fillStyle = ringGrad;
        ctx.fill();
        ctx.strokeStyle = '#8B5CF6';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      } else if (visualizerMode === 'retro') {
        // Draw Glowing Sine Waves
        ctx.beginPath();
        ctx.lineWidth = 2;
        
        const gradient = ctx.createLinearGradient(0, 0, width, 0);
        gradient.addColorStop(0, '#3B82F6');
        gradient.addColorStop(0.5, '#8B5CF6');
        gradient.addColorStop(1, '#EC4899');
        ctx.strokeStyle = gradient;

        for (let i = 0; i < width; i++) {
          const dataIndex = Math.floor((i / width) * bufferLength);
          const amp = (dataArray[dataIndex] / 255) * 50;
          const y = height / 2 + Math.sin(i * 0.05 + performance.now() * 0.003) * amp;

          if (i === 0) {
            ctx.moveTo(i, y);
          } else {
            ctx.lineTo(i, y);
          }
        }
        ctx.stroke();
      }

      animationFrameId.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isFullscreen, visualizerMode, analyserNode, isPlaying]);

  if (!currentSong) return null;

  return (
    <AnimatePresence>
      {isFullscreen && (
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          className="fixed inset-0 z-50 bg-[#050508] overflow-hidden flex flex-col justify-between"
        >
          {/* Ambient blurred glow background matching song colors */}
          <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-brand-purple/15 via-[#050508]/90 to-[#050508]" />
            <div className="absolute top-[20%] left-[20%] w-[50vw] h-[50vw] rounded-full bg-brand-purple/10 filter blur-[150px] animate-pulse" />
            <div className="absolute bottom-[20%] right-[20%] w-[45vw] h-[45vw] rounded-full bg-brand-blue/10 filter blur-[150px] animate-pulse" />
            <div className="absolute inset-0 bg-noise-pattern opacity-10" />
          </div>

          {/* Top Bar Header */}
          <div className="flex items-center justify-between px-6 py-6 border-b border-white/5 backdrop-blur-md bg-white/2">
            <button
              onClick={() => setIsFullscreen(false)}
              className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition"
            >
              <ChevronDown className="w-6 h-6" />
            </button>
            
            <div className="text-center">
              <span className="text-[10px] uppercase font-bold tracking-widest text-white/30 block mb-0.5">
                Now Playing
              </span>
              <span className="font-outfit font-bold text-sm text-white">
                PulseWave X Decoders
              </span>
            </div>

            {/* Right side toggles */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowQueueInFullscreen(!showQueueInFullscreen)}
                className={`p-2 rounded-full transition ${
                  showQueueInFullscreen ? 'bg-brand-purple text-white shadow-neon-purple' : 'hover:bg-white/10 text-white/60 hover:text-white'
                }`}
              >
                <ListMusic className="w-5 h-5" />
              </button>

              <div className="flex bg-white/5 border border-white/10 rounded-full p-0.5">
                {[
                  { id: 'ring', label: 'Ring', icon: Activity },
                  { id: 'bars', label: 'Bars', icon: Sliders },
                  { id: 'retro', label: 'Retro', icon: Music }
                ].map((mode) => {
                  const Icon = mode.icon;
                  const isCurrent = visualizerMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      onClick={() => setVisualizerMode(mode.id as any)}
                      className={`p-1.5 rounded-full transition ${isCurrent ? 'bg-brand-purple text-white' : 'text-white/40 hover:text-white'}`}
                      title={mode.label}
                    >
                      <Icon className="w-4 h-4" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Immersive Main Panel Area */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 max-w-6xl w-full mx-auto px-6 py-6 items-center gap-10 overflow-hidden">
            
            {/* Left Column: Visualizer & Cover */}
            <div className="relative w-full h-[320px] md:h-[450px] flex items-center justify-center rounded-3xl overflow-hidden glass-panel border border-brand-glassBorder/10 shadow-glass">
              {/* Canvas visualizer layer */}
              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

              {/* Floating music notes */}
              <FloatingNotes isPlaying={isPlaying} />

              {/* Rotating Cover element */}
              <motion.div
                layoutId={`cover-${currentSong.id}`}
                className="w-44 h-44 md:w-60 md:h-60 rounded-full overflow-hidden shadow-2xl z-10 border-4 border-brand-darkGray relative flex-shrink-0"
              >
                <img 
                  src={currentSong.coverUrl} 
                  alt={currentSong.title}
                  className="w-full h-full object-cover select-none"
                  style={{
                    animation: 'spin 30s linear infinite',
                    animationPlayState: isPlaying ? 'running' : 'paused'
                  }}
                />
                
                {/* Audio pulse glowing inner ring */}
                {isPlaying && (
                  <div className="absolute inset-0 rounded-full ring-4 ring-brand-purple/40 animate-pulse-glow" />
                )}
              </motion.div>
            </div>

            {/* Right Column: Synced Lyrics OR Queue list */}
            <div className="h-[300px] md:h-[450px] flex flex-col justify-between overflow-hidden">
              <AnimatePresence mode="wait">
                {showQueueInFullscreen ? (
                  /* Queue List View */
                  <motion.div
                    key="queue"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="flex-1 flex flex-col overflow-hidden"
                  >
                    <h3 className="font-outfit font-bold text-lg text-white mb-3">Up Next in Queue</h3>
                    <div className="flex-1 overflow-y-auto custom-scrollbar divide-y divide-white/5 space-y-1">
                      {queue.map((song, index) => {
                        const isThisActive = song.id === currentSong.id;
                        return (
                          <div
                            key={`${song.id}-${index}`}
                            onClick={() => useMusicStore.getState().playSong(song)}
                            className={`flex items-center gap-3 p-2 rounded-xl cursor-pointer hover:bg-white/5 transition ${
                              isThisActive ? 'bg-white/5 border border-white/10' : ''
                            }`}
                          >
                            <img src={song.coverUrl} alt={song.title} className="w-10 h-10 rounded-lg object-cover" />
                            <div className="overflow-hidden flex-1">
                              <h4 className={`text-sm font-semibold truncate ${isThisActive ? 'text-brand-neonPurple' : 'text-white'}`}>
                                {song.title}
                              </h4>
                              <p className="text-xs text-white/50 truncate">{song.artist}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </motion.div>
                ) : (
                  /* High Fidelity Lyrics Panel */
                  <motion.div
                    key="lyrics"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    ref={lyricsContainerRef}
                    className="flex-1 overflow-y-auto px-4 py-8 custom-scrollbar space-y-6 text-center lg:text-left select-none"
                  >
                    {currentSong.lyrics.map((line, idx) => {
                      const isActive = idx === activeLyricIndex;
                      return (
                        <p
                          key={idx}
                          ref={isActive ? activeLyricRef : null}
                          onClick={() => setCurrentTime(line.time)}
                          className={`font-outfit font-bold transition-all duration-300 cursor-pointer ${
                            isActive
                              ? 'text-2xl md:text-3xl text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] opacity-100 scale-105'
                              : 'text-lg md:text-xl text-white/35 hover:text-white/60 hover:scale-102'
                          }`}
                        >
                          {line.text}
                        </p>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Bottom Bar: Player progress & Playback Controls */}
          <div className="px-6 py-6 border-t border-white/5 backdrop-blur-md bg-white/2 space-y-4">
            <div className="max-w-4xl mx-auto space-y-3">
              {/* Info & Favorite details */}
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl md:text-2xl font-outfit font-black text-white">{currentSong.title}</h2>
                  <p className="text-xs md:text-sm text-brand-neonPurple mt-0.5">{currentSong.artist}</p>
                </div>
                <button
                  onClick={() => toggleFavorite(currentSong.id)}
                  className="p-2.5 rounded-full bg-white/5 hover:bg-white/10 text-white/50 hover:text-white transition"
                >
                  <Heart className={`w-5 h-5 ${isFavorited ? 'fill-red-500 text-red-500 scale-110' : ''}`} />
                </button>
              </div>

              {/* Slider seekbar */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-white/40 tracking-widest">{formatTime(currentTime)}</span>
                <div className="flex-1 relative flex items-center group">
                  <input
                    type="range"
                    min="0"
                    max={duration || 100}
                    step="0.1"
                    value={currentTime}
                    onChange={handleSeekChange}
                    className="custom-range"
                  />
                  <div 
                    className="absolute left-0 top-1/2 -translate-y-1/2 bg-gradient-to-r from-brand-purple to-brand-blue rounded-full pointer-events-none group-hover:from-brand-neonPurple group-hover:to-brand-neonBlue transition-all duration-300"
                    style={{ width: `${progressPercent}%`, height: '4px' }}
                  />
                </div>
                <span className="text-xs font-mono text-white/40 tracking-widest">{formatTime(duration)}</span>
              </div>

              {/* Action buttons controls */}
              <div className="flex items-center justify-between pt-2">
                <button
                  onClick={toggleShuffle}
                  className={`p-2 rounded-full transition ${shuffle ? 'text-brand-neonBlue drop-shadow-neon-blue' : 'text-white/40 hover:text-white'}`}
                >
                  <Shuffle className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-6">
                  <button onClick={prevSong} className="text-white/60 hover:text-white transition">
                    <SkipBack className="w-6 h-6 fill-current" />
                  </button>

                  <button
                    onClick={togglePlay}
                    className="w-14 h-14 rounded-full bg-white text-brand-dark flex items-center justify-center hover:scale-105 active:scale-95 shadow-lg shadow-brand-purple/20 hover:bg-brand-neonPurple hover:text-white hover:shadow-brand-purple/45 transition duration-300"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6 fill-current" />
                    ) : (
                      <Play className="w-6 h-6 fill-current translate-x-0.5" />
                    )}
                  </button>

                  <button onClick={nextSong} className="text-white/60 hover:text-white transition">
                    <SkipForward className="w-6 h-6 fill-current" />
                  </button>
                </div>

                <div className="flex items-center gap-4">
                  {/* Volume Slider in full screen */}
                  <div className="hidden sm:flex items-center gap-2 group/vol">
                    <button onClick={toggleMute} className="text-white/50 hover:text-white transition">
                      {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={isMuted ? 0 : volume}
                      onChange={(e) => setVolume(parseFloat(e.target.value))}
                      className="custom-range w-20"
                    />
                  </div>

                  <button
                    onClick={toggleRepeat}
                    className={`p-2 rounded-full transition ${
                      repeat !== 'none' ? 'text-brand-neonPurple drop-shadow-neon-purple' : 'text-white/40 hover:text-white'
                    }`}
                  >
                    <Repeat className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default ExpandedPlayer;
