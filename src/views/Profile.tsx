import React from 'react';
import { useMusicStore } from '../store/useMusicStore';
import { User, Shield, Radio, Heart, ListMusic } from 'lucide-react';
import { motion } from 'framer-motion';

export const Profile: React.FC = () => {
  const { favorites, playlists, history } = useMusicStore();

  const stats = [
    { label: 'Favorites', value: favorites.length, icon: Heart, color: 'text-red-400 bg-red-500/10' },
    { label: 'Playlists', value: playlists.length, icon: ListMusic, color: 'text-brand-purple bg-brand-purple/10' },
    { label: 'History Size', value: history.length, icon: Radio, color: 'text-brand-blue bg-brand-blue/10' }
  ];

  return (
    <div className="space-y-8 pb-12 overflow-y-auto max-h-[calc(100vh-10rem)] pr-2 custom-scrollbar">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6 md:p-8 rounded-3xl border border-brand-glassBorder/10 relative overflow-hidden flex flex-col md:flex-row items-center gap-6"
      >
        <div className="absolute top-0 right-0 w-[20vw] h-[20vw] rounded-full bg-brand-purple/10 filter blur-[80px]" />
        
        {/* User avatar */}
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-brand-purple to-brand-blue p-1 flex items-center justify-center shadow-lg shadow-brand-purple/20">
          <div className="w-full h-full rounded-full bg-[#0d0d15] flex items-center justify-center text-white">
            <User className="w-10 h-10" />
          </div>
        </div>

        {/* User description */}
        <div className="text-center md:text-left space-y-2">
          <div className="flex flex-col md:flex-row items-center gap-2.5">
            <h2 className="text-2xl md:text-3xl font-outfit font-black tracking-wide">Karthik</h2>
            <div className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-brand-purple/20 border border-brand-purple/30 text-[10px] font-bold text-brand-neonPurple tracking-wider uppercase">
              <Shield className="w-3 h-3" />
              ELITE AUDIO NODE
            </div>
          </div>
          <p className="text-sm text-white/50 max-w-md">
            Registered on the grid in July 2026. Customizing high-fidelity audio frequencies to fit mental bandwidth loops.
          </p>
        </div>
      </motion.div>

      {/* Grid statistics metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-5 rounded-2xl flex items-center gap-5 border border-brand-glassBorder/10"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-white/40 block">{stat.label}</span>
                <span className="font-outfit font-black text-2xl text-white mt-0.5">{stat.value}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* User settings badges */}
      <div className="glass-panel p-6 rounded-2xl border border-brand-glassBorder/10 space-y-4">
        <h3 className="font-outfit font-bold text-base text-white border-b border-white/5 pb-3">Grid Permissions</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="text-white/60">Audio Visualizer Rendering</span>
            <span className="text-green-400 font-semibold uppercase">ACTIVE (WebGL & Canvas)</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-white/60">Keyboard Media Shortcuts</span>
            <span className="text-green-400 font-semibold uppercase">ACTIVE (Keyboard API)</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-white/60">LocalStorage Memory Synced</span>
            <span className="text-green-400 font-semibold uppercase">SYNCED (pulsewave-x-store)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Profile;
