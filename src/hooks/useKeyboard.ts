import { useEffect } from 'react';
import { useMusicStore } from '../store/useMusicStore';

export const useKeyboard = () => {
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
    toggleFavorite,
    isFullscreen,
    setIsFullscreen
  } = useMusicStore();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if user is typing in an input or textarea
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return;
      }

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          togglePlay();
          break;
        case 'ArrowRight':
          e.preventDefault();
          if (currentSong) {
            const nextTime = Math.min(currentTime + 5, duration);
            setCurrentTime(nextTime);
          }
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (currentSong) {
            const prevTime = Math.max(currentTime - 5, 0);
            setCurrentTime(prevTime);
          }
          break;
        case 'ArrowUp':
          e.preventDefault();
          setVolume(Math.min(volume + 0.05, 1));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setVolume(Math.max(volume - 0.05, 0));
          break;
        case 'KeyM':
          toggleMute();
          break;
        case 'KeyN':
          nextSong();
          break;
        case 'KeyP':
          prevSong();
          break;
        case 'KeyL':
          if (currentSong) {
            toggleFavorite(currentSong.id);
          }
          break;
        case 'Escape':
          if (isFullscreen) {
            setIsFullscreen(false);
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    currentSong,
    isPlaying,
    volume,
    isMuted,
    currentTime,
    duration,
    isFullscreen,
    togglePlay,
    setVolume,
    toggleMute,
    nextSong,
    prevSong,
    toggleFavorite,
    setIsFullscreen,
    setCurrentTime
  ]);
};
export default useKeyboard;
