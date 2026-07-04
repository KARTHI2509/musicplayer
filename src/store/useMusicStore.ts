import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { mockSongs } from '../data/mockMusic';
import type { Song } from '../data/mockMusic';

interface Playlist {
  id: string;
  name: string;
  songIds: string[];
  createdAt: string;
}

interface MusicState {
  // Playback state
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  currentTime: number;
  duration: number;
  queue: Song[];
  originalQueue: Song[]; // Cache for toggleShuffle
  currentIndex: number;
  shuffle: boolean;
  repeat: 'none' | 'all' | 'one';
  
  // Audio context references (non-serializable, kept out of persist)
  audioContext: AudioContext | null;
  analyserNode: AnalyserNode | null;

  // Media Library state
  favorites: string[]; // Song IDs
  history: string[]; // Recent Song IDs
  playlists: Playlist[];
  
  // Navigation & View state
  activePage: string;
  searchQuery: string;
  activeArtistId: string | null;
  activeAlbumId: string | null;
  activePlaylistId: string | null;
  isFullscreen: boolean;
  visualizerMode: 'ring' | 'bars' | 'retro';

  // Equalizer, Sleep Timer, Playback Speed
  eqBass: number;
  eqMid: number;
  eqTreble: number;
  eqPreset: string;
  sleepTimerTimeRemaining: number;
  sleepTimerActive: boolean;
  playbackRate: number;

  // Playback controls actions
  setCurrentSong: (song: Song | null) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setVolume: (volume: number) => void;
  setIsMuted: (isMuted: boolean) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setQueue: (queue: Song[]) => void;
  setCurrentIndex: (index: number) => void;
  
  togglePlay: () => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  toggleRepeat: () => void;
  
  playSong: (song: Song, queueContext?: Song[]) => void;
  nextSong: () => void;
  prevSong: () => void;

  // Web Audio Context actions
  setAudioNodes: (context: AudioContext, analyser: AnalyserNode) => void;

  // Library actions
  toggleFavorite: (songId: string) => void;
  addToHistory: (songId: string) => void;
  createPlaylist: (name: string) => void;
  deletePlaylist: (id: string) => void;
  addSongToPlaylist: (playlistId: string, songId: string) => void;
  removeSongFromPlaylist: (playlistId: string, songId: string) => void;

  // Equalizer & Timer actions
  setEqBass: (val: number) => void;
  setEqMid: (val: number) => void;
  setEqTreble: (val: number) => void;
  setEqPreset: (presetName: string) => void;
  setSleepTimer: (minutes: number) => void;
  tickSleepTimer: () => void;
  setPlaybackRate: (rate: number) => void;

  // View actions
  setActivePage: (page: string) => void;
  setSearchQuery: (query: string) => void;
  setActiveArtistId: (id: string | null) => void;
  setActiveAlbumId: (id: string | null) => void;
  setActivePlaylistId: (id: string | null) => void;
  setIsFullscreen: (isFullscreen: boolean) => void;
  setVisualizerMode: (mode: 'ring' | 'bars' | 'retro') => void;
}

export const useMusicStore = create<MusicState>()(
  persist(
    (set, get) => ({
      // Default state
      currentSong: null,
      isPlaying: false,
      volume: 0.7,
      isMuted: false,
      currentTime: 0,
      duration: 0,
      queue: mockSongs, // Start queue with mock songs by default
      originalQueue: mockSongs,
      currentIndex: -1,
      shuffle: false,
      repeat: 'all',
      audioContext: null,
      analyserNode: null,
      favorites: [],
      history: [],
      playlists: [
        {
          id: 'p-1',
          name: 'Cybernetic Vibes',
          songIds: ['song-1', 'song-4', 'song-7'],
          createdAt: new Date().toISOString()
        },
        {
          id: 'p-2',
          name: 'Late Night Coding',
          songIds: ['song-3', 'song-6', 'song-5'],
          createdAt: new Date().toISOString()
        }
      ],
      activePage: 'home',
      searchQuery: '',
      activeArtistId: null,
      activeAlbumId: null,
      activePlaylistId: null,
      isFullscreen: false,
      visualizerMode: 'ring',
      eqBass: 0,
      eqMid: 0,
      eqTreble: 0,
      eqPreset: 'Flat',
      sleepTimerTimeRemaining: 0,
      sleepTimerActive: false,
      playbackRate: 1.0,

      // Actions
      setCurrentSong: (song) => set({ currentSong: song }),
      setIsPlaying: (isPlaying) => set({ isPlaying }),
      setVolume: (volume) => set({ volume }),
      setIsMuted: (isMuted) => set({ isMuted }),
      setCurrentTime: (currentTime) => set({ currentTime }),
      setDuration: (duration) => set({ duration }),
      setQueue: (queue) => set({ queue }),
      setCurrentIndex: (currentIndex) => set({ currentIndex }),

      togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),
      toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
      
      toggleShuffle: () => set((state) => {
        const nextShuffle = !state.shuffle;
        if (nextShuffle) {
          // Shuffle queue while keeping currentSong at its index or just randomizing
          const current = state.currentSong;
          let shuffled = [...state.queue];
          
          // Fisher-Yates shuffle
          for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
          }

          if (current) {
            // Put current song first in the shuffled queue
            shuffled = shuffled.filter(s => s.id !== current.id);
            shuffled.unshift(current);
          }
          
          return {
            shuffle: nextShuffle,
            queue: shuffled,
            currentIndex: current ? 0 : state.currentIndex
          };
        } else {
          // Restore original queue
          const current = state.currentSong;
          const original = [...state.originalQueue];
          const newIndex = current ? original.findIndex(s => s.id === current.id) : -1;
          
          return {
            shuffle: nextShuffle,
            queue: original,
            currentIndex: newIndex
          };
        }
      }),

      toggleRepeat: () => set((state) => {
        const repeatModes: ('none' | 'all' | 'one')[] = ['none', 'all', 'one'];
        const nextIndex = (repeatModes.indexOf(state.repeat) + 1) % repeatModes.length;
        return { repeat: repeatModes[nextIndex] };
      }),

      playSong: (song, queueContext) => {
        const activeQueue = queueContext || get().queue;
        const index = activeQueue.findIndex((s) => s.id === song.id);
        
        // Add to history
        get().addToHistory(song.id);

        set({
          currentSong: song,
          isPlaying: true,
          queue: activeQueue,
          originalQueue: queueContext ? [...queueContext] : get().originalQueue,
          currentIndex: index !== -1 ? index : 0
        });
      },

      nextSong: () => {
        const { queue, currentIndex, repeat } = get();
        if (queue.length === 0) return;

        let nextIdx = currentIndex + 1;
        
        if (nextIdx >= queue.length) {
          if (repeat === 'all') {
            nextIdx = 0;
          } else {
            set({ isPlaying: false });
            return;
          }
        }

        const song = queue[nextIdx];
        if (song) {
          get().playSong(song);
        }
      },

      prevSong: () => {
        const { queue, currentIndex, currentTime } = get();
        if (queue.length === 0) return;

        // If song is past 3 seconds, restart it instead of going to previous song
        if (currentTime > 3) {
          set({ currentTime: 0 });
          // Trigger time update reset externally
          return;
        }

        let prevIdx = currentIndex - 1;
        if (prevIdx < 0) {
          prevIdx = queue.length - 1; // loop back
        }

        const song = queue[prevIdx];
        if (song) {
          get().playSong(song);
        }
      },

      setAudioNodes: (context, analyser) => set({
        audioContext: context,
        analyserNode: analyser
      }),

      toggleFavorite: (songId) => set((state) => {
        const favorites = state.favorites.includes(songId)
          ? state.favorites.filter((id) => id !== songId)
          : [...state.favorites, songId];
        return { favorites };
      }),

      addToHistory: (songId) => set((state) => {
        // Keep unique entries, push to start, cap at 20 songs
        const cleanHistory = state.history.filter((id) => id !== songId);
        return {
          history: [songId, ...cleanHistory].slice(0, 20)
        };
      }),

      createPlaylist: (name) => set((state) => {
        const newPlaylist: Playlist = {
          id: `p-${Date.now()}`,
          name,
          songIds: [],
          createdAt: new Date().toISOString()
        };
        return {
          playlists: [...state.playlists, newPlaylist]
        };
      }),

      deletePlaylist: (id) => set((state) => ({
        playlists: state.playlists.filter((p) => p.id !== id)
      })),

      addSongToPlaylist: (playlistId, songId) => set((state) => {
        const playlists = state.playlists.map((playlist) => {
          if (playlist.id === playlistId) {
            // Prevent duplicate entries
            const songIds = playlist.songIds.includes(songId)
              ? playlist.songIds
              : [...playlist.songIds, songId];
            return { ...playlist, songIds };
          }
          return playlist;
        });
        return { playlists };
      }),

      removeSongFromPlaylist: (playlistId, songId) => set((state) => {
        const playlists = state.playlists.map((playlist) => {
          if (playlist.id === playlistId) {
            return {
              ...playlist,
              songIds: playlist.songIds.filter((id) => id !== songId)
            };
          }
          return playlist;
        });
        return { playlists };
      }),

      setActivePage: (activePage) => {
        // Reset subview focus on page switch
        set({
          activePage,
          activeArtistId: null,
          activeAlbumId: null,
          activePlaylistId: null
        });
      },
      
      setSearchQuery: (searchQuery) => set({ searchQuery }),
      setActiveArtistId: (activeArtistId) => set({ activeArtistId, activePage: 'artist-detail' }),
      setActiveAlbumId: (activeAlbumId) => set({ activeAlbumId, activePage: 'album-detail' }),
      setActivePlaylistId: (activePlaylistId) => set({ activePlaylistId, activePage: 'playlist-detail' }),
      setIsFullscreen: (isFullscreen) => set({ isFullscreen }),
      setVisualizerMode: (visualizerMode) => set({ visualizerMode }),

      setEqBass: (val) => set({ eqBass: val }),
      setEqMid: (val) => set({ eqMid: val }),
      setEqTreble: (val) => set({ eqTreble: val }),
      setEqPreset: (presetName) => {
        let bass = 0;
        let mid = 0;
        let treble = 0;

        switch (presetName) {
          case 'Bass Booster':
            bass = 6;
            mid = 1;
            treble = -1;
            break;
          case 'Vocal Booster':
            bass = -2;
            mid = 5;
            treble = 2;
            break;
          case 'Electronic':
            bass = 4;
            mid = -1;
            treble = 4;
            break;
          case 'Lofi':
            bass = 3;
            mid = 2;
            treble = -3;
            break;
          case 'Flat':
          default:
            bass = 0;
            mid = 0;
            treble = 0;
            break;
        }
        set({ eqPreset: presetName, eqBass: bass, eqMid: mid, eqTreble: treble });
      },
      setSleepTimer: (minutes) => {
        if (minutes <= 0) {
          set({ sleepTimerTimeRemaining: 0, sleepTimerActive: false });
        } else {
          set({ sleepTimerTimeRemaining: minutes * 60, sleepTimerActive: true });
        }
      },
      tickSleepTimer: () => {
        const { sleepTimerTimeRemaining, sleepTimerActive } = get();
        if (!sleepTimerActive) return;

        if (sleepTimerTimeRemaining <= 1) {
          // Pause song when timer hits 0
          set({ sleepTimerTimeRemaining: 0, sleepTimerActive: false, isPlaying: false });
        } else {
          set({ sleepTimerTimeRemaining: sleepTimerTimeRemaining - 1 });
        }
      },
      setPlaybackRate: (rate) => set({ playbackRate: rate })
    }),
    {
      name: 'pulsewave-x-store',
      storage: createJSONStorage(() => localStorage),
      // Only persist specific variables (exclude non-serializable fields and transient playback state)
      partialize: (state) => ({
        favorites: state.favorites,
        history: state.history,
        playlists: state.playlists,
        volume: state.volume,
        isMuted: state.isMuted,
        shuffle: state.shuffle,
        repeat: state.repeat,
        visualizerMode: state.visualizerMode,
        eqBass: state.eqBass,
        eqMid: state.eqMid,
        eqTreble: state.eqTreble,
        eqPreset: state.eqPreset,
        playbackRate: state.playbackRate
      }),
    }
  )
);
export type { Playlist };
