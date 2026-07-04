import React from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { Sliders, Volume2, RotateCcw, AlertTriangle, Clock, SlidersHorizontal } from 'lucide-react';

export const Settings: React.FC = () => {
  const { 
    visualizerMode, 
    setVisualizerMode,
    volume,
    setVolume,
    isMuted,
    toggleMute,
    eqBass,
    setEqBass,
    eqMid,
    setEqMid,
    eqTreble,
    setEqTreble,
    eqPreset,
    setEqPreset,
    sleepTimerTimeRemaining,
    sleepTimerActive,
    setSleepTimer
  } = useMusicStore();

  const handleReset = () => {
    localStorage.removeItem('pulsewave-x-store');
    window.location.reload();
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const presets = ['Flat', 'Bass Booster', 'Vocal Booster', 'Electronic', 'Lofi'];

  return (
    <div className="space-y-8 pb-12 overflow-y-auto max-h-[calc(100vh-10rem)] pr-2 custom-scrollbar">
      {/* Page Title */}
      <div>
        <h2 className="text-3xl font-outfit font-black text-white tracking-wide">
          Settings Panel
        </h2>
        <p className="text-white/40 text-sm mt-1">
          Adjust the visual, audio, and database parameters of your music player.
        </p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        
        {/* Visualizer Mode settings */}
        <section className="glass-panel p-6 rounded-2xl border border-brand-glassBorder/10 space-y-4">
          <div className="flex items-center gap-3 border-b border-white/5 pb-3">
            <Sliders className="w-5 h-5 text-brand-purple" />
            <h3 className="font-outfit font-bold text-base">Visualizer Configuration</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { id: 'ring', label: 'Neon Glow Ring', desc: 'Bouncing frequency circle surrounding the album art.' },
              { id: 'bars', label: 'Equalizer Bars', desc: 'Sleek moving vertical audio spectrum analyser.' },
              { id: 'retro', label: 'Retro Canvas', desc: 'Stylized glowing waveforms mapped to specific frequencies.' }
            ].map((mode) => (
              <div
                key={mode.id}
                onClick={() => setVisualizerMode(mode.id as any)}
                className={`p-4 rounded-xl cursor-pointer border transition duration-300 ${
                  visualizerMode === mode.id
                    ? 'bg-brand-purple/10 border-brand-purple text-white shadow-neon-purple'
                    : 'bg-white/5 border-white/5 text-white/60 hover:border-white/10'
                }`}
              >
                <h4 className="font-sans font-bold text-sm">{mode.label}</h4>
                <p className="text-xs text-white/40 mt-1">{mode.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Audio Equalizer settings */}
        <section className="glass-panel p-6 rounded-2xl border border-brand-glassBorder/10 space-y-4">
          <div className="flex items-center gap-3 border-b border-white/5 pb-3">
            <SlidersHorizontal className="w-5 h-5 text-brand-neonPurple" />
            <h3 className="font-outfit font-bold text-base">Immersive Equalizer</h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Presets Column */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase font-bold tracking-wider text-white/40">Presets</h4>
              <div className="flex flex-wrap lg:flex-col gap-2">
                {presets.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setEqPreset(preset)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold border text-left transition duration-300 ${
                      eqPreset === preset
                        ? 'bg-brand-purple text-white border-brand-purple shadow-neon-purple'
                        : 'bg-white/5 border-white/5 text-white/60 hover:border-white/10 hover:text-white'
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>

            {/* Manual Sliders Column */}
            <div className="lg:col-span-2 space-y-4">
              <h4 className="text-xs uppercase font-bold tracking-wider text-white/40">Manual Fine-Tuning</h4>
              
              <div className="space-y-4">
                {/* Bass */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-white/70">Bass (100 Hz)</span>
                    <span className="font-mono font-bold text-brand-neonPurple">{eqBass > 0 ? `+${eqBass}` : eqBass} dB</span>
                  </div>
                  <input
                    type="range"
                    min="-10"
                    max="10"
                    step="1"
                    value={eqBass}
                    onChange={(e) => {
                      setEqBass(parseInt(e.target.value));
                      if (eqPreset !== 'Custom') setEqPreset('Custom');
                    }}
                    className="custom-range"
                  />
                </div>

                {/* Mid */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-white/70">Mid (1000 Hz)</span>
                    <span className="font-mono font-bold text-brand-neonPurple">{eqMid > 0 ? `+${eqMid}` : eqMid} dB</span>
                  </div>
                  <input
                    type="range"
                    min="-10"
                    max="10"
                    step="1"
                    value={eqMid}
                    onChange={(e) => {
                      setEqMid(parseInt(e.target.value));
                      if (eqPreset !== 'Custom') setEqPreset('Custom');
                    }}
                    className="custom-range"
                  />
                </div>

                {/* Treble */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-white/70">Treble (8000 Hz)</span>
                    <span className="font-mono font-bold text-brand-neonPurple">{eqTreble > 0 ? `+${eqTreble}` : eqTreble} dB</span>
                  </div>
                  <input
                    type="range"
                    min="-10"
                    max="10"
                    step="1"
                    value={eqTreble}
                    onChange={(e) => {
                      setEqTreble(parseInt(e.target.value));
                      if (eqPreset !== 'Custom') setEqPreset('Custom');
                    }}
                    className="custom-range"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Audio Output & Sleep Timer settings */}
        <section className="glass-panel p-6 rounded-2xl border border-brand-glassBorder/10 space-y-6">
          <div className="flex items-center gap-3 border-b border-white/5 pb-3">
            <Volume2 className="w-5 h-5 text-brand-blue" />
            <h3 className="font-outfit font-bold text-base">Audio Properties & Utilities</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left side: Volume & Mute */}
            <div className="space-y-4">
              <h4 className="text-xs uppercase font-bold tracking-wider text-white/40">Master Controls</h4>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-white/60">Volume level:</span>
                  <span className="text-brand-neonBlue font-mono font-bold">{Math.round(volume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="custom-range"
                />
              </div>

              <div className="flex items-center justify-between py-2 border-t border-white/5 pt-4">
                <div>
                  <h5 className="text-xs font-semibold text-white">Muted Playback</h5>
                  <p className="text-[10px] text-white/40 mt-0.5">Toggle to silence output without changing master volume.</p>
                </div>
                <button
                  onClick={toggleMute}
                  className={`w-12 h-6 rounded-full relative transition duration-300 ${isMuted ? 'bg-red-500' : 'bg-brand-purple'}`}
                >
                  <div 
                    className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all duration-300 ${
                      isMuted ? 'left-7' : 'left-1'
                    }`} 
                  />
                </button>
              </div>
            </div>

            {/* Right side: Sleep Timer */}
            <div className="space-y-4 border-t md:border-t-0 md:border-l border-white/5 pt-4 md:pt-0 md:pl-8">
              <div className="flex items-center justify-between">
                <h4 className="text-xs uppercase font-bold tracking-wider text-white/40">Sleep Timer</h4>
                {sleepTimerActive && (
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20 text-brand-neonPurple text-[10px] font-bold font-mono animate-pulse">
                    <Clock className="w-3 h-3" />
                    <span>{formatTimer(sleepTimerTimeRemaining)} MINS</span>
                  </div>
                )}
              </div>

              <p className="text-[10px] text-white/40">Automatically pause playback after a set duration.</p>
              
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: 'Off', val: 0 },
                  { label: '5m', val: 5 },
                  { label: '15m', val: 15 },
                  { label: '30m', val: 30 },
                  { label: '45m', val: 45 },
                  { label: '60m', val: 60 }
                ].map((timer) => {
                  const isActive = (timer.val === 0 && !sleepTimerActive) || (timer.val > 0 && sleepTimerActive && Math.abs(sleepTimerTimeRemaining - timer.val * 60) < 5);
                  return (
                    <button
                      key={timer.label}
                      onClick={() => setSleepTimer(timer.val)}
                      className={`py-2 rounded-xl text-xs font-semibold border text-center transition duration-300 ${
                        isActive
                          ? 'bg-brand-purple text-white border-brand-purple shadow-neon-purple'
                          : 'bg-white/5 border-white/5 text-white/60 hover:border-white/10 hover:text-white'
                      }`}
                    >
                      {timer.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Reset / Core options settings */}
        <section className="glass-panel p-6 rounded-2xl border border-brand-glassBorder/10 space-y-4 border-red-500/10">
          <div className="flex items-center gap-3 border-b border-white/5 pb-3">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            <h3 className="font-outfit font-bold text-base text-red-400">Advanced Grid Control</h3>
          </div>

          <div className="space-y-4">
            <p className="text-xs text-white/50 max-w-xl">
              This resets user databases (custom playlists, liked history, search presets) stored locally on this machine.
            </p>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border border-red-500/20 text-xs font-semibold transition duration-300"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Local Storage Database
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};
export default Settings;
