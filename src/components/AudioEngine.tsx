import React, { useEffect, useRef } from 'react';
import { useMusicStore } from '../store/useMusicStore';

export const AudioEngine: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Refs for BiquadFilter equalizer nodes
  const bassFilterRef = useRef<BiquadFilterNode | null>(null);
  const midFilterRef = useRef<BiquadFilterNode | null>(null);
  const trebleFilterRef = useRef<BiquadFilterNode | null>(null);

  const {
    currentSong,
    isPlaying,
    volume,
    isMuted,
    currentTime,
    setCurrentTime,
    setDuration,
    setIsPlaying,
    nextSong,
    audioContext,
    setAudioNodes,
    eqBass,
    eqMid,
    eqTreble,
    playbackRate,
    sleepTimerActive,
    tickSleepTimer
  } = useMusicStore();

  // Handle initialization of Web Audio API context
  const initWebAudio = () => {
    if (audioContext || !audioRef.current) return;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioCtx();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256; // reasonable size for spectrum mapping

      const source = ctx.createMediaElementSource(audioRef.current);

      // Create Equalizer Filters (lowshelf, peaking, highshelf)
      const bass = ctx.createBiquadFilter();
      bass.type = 'lowshelf';
      bass.frequency.value = 100;
      bass.gain.value = eqBass;
      bassFilterRef.current = bass;

      const mid = ctx.createBiquadFilter();
      mid.type = 'peaking';
      mid.Q.value = 1.0;
      mid.frequency.value = 1000;
      mid.gain.value = eqMid;
      midFilterRef.current = mid;

      const treble = ctx.createBiquadFilter();
      treble.type = 'highshelf';
      treble.frequency.value = 8000;
      treble.gain.value = eqTreble;
      trebleFilterRef.current = treble;

      // Connect nodes: source -> bass -> mid -> treble -> analyser -> destination
      source.connect(bass);
      bass.connect(mid);
      mid.connect(treble);
      treble.connect(analyser);
      analyser.connect(ctx.destination);

      setAudioNodes(ctx, analyser);
    } catch (err) {
      console.warn("Failed to initialize Web Audio API: ", err);
    }
  };

  // Sync Equalizer values
  useEffect(() => {
    if (bassFilterRef.current) {
      bassFilterRef.current.gain.setValueAtTime(eqBass, audioContext?.currentTime || 0);
    }
  }, [eqBass, audioContext]);

  useEffect(() => {
    if (midFilterRef.current) {
      midFilterRef.current.gain.setValueAtTime(eqMid, audioContext?.currentTime || 0);
    }
  }, [eqMid, audioContext]);

  useEffect(() => {
    if (trebleFilterRef.current) {
      trebleFilterRef.current.gain.setValueAtTime(eqTreble, audioContext?.currentTime || 0);
    }
  }, [eqTreble, audioContext]);

  // Sync Playback Speed Rate
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.playbackRate = playbackRate;
  }, [playbackRate, currentSong]);

  // Handle Sleep Timer countdown ticks
  useEffect(() => {
    if (!sleepTimerActive || !isPlaying) return;

    const timer = setInterval(() => {
      tickSleepTimer();
    }, 1000);

    return () => clearInterval(timer);
  }, [sleepTimerActive, isPlaying, tickSleepTimer]);

  // Sync currentSong and isPlaying states together to prevent race conditions
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Handle source switching
    if (currentSong && audio.src !== currentSong.audioUrl) {
      // Pause first to clear any active stream
      audio.pause();
      audio.src = currentSong.audioUrl;
      audio.load();
      setCurrentTime(0);
    }

    // Handle playback control
    if (isPlaying && currentSong) {
      // Resume context if suspended (browser security autoplays)
      if (audioContext && audioContext.state === 'suspended') {
        audioContext.resume();
      } else if (!audioContext) {
        initWebAudio();
      }
      
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.warn("Audio playback failed or interrupted:", error);
          setIsPlaying(false);
        });
      }
    } else {
      audio.pause();
    }
  }, [currentSong, isPlaying]);

  // Sync volume and mute status
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  // Sync seek events from outside
  useEffect(() => {
    if (!audioRef.current) return;
    // Check if the difference is substantial to avoid loop updates
    const diff = Math.abs(audioRef.current.currentTime - currentTime);
    if (diff > 1.2) {
      audioRef.current.currentTime = currentTime;
    }
  }, [currentTime]);

  const handleTimeUpdate = () => {
    if (!audioRef.current) return;
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!audioRef.current) return;
    setDuration(audioRef.current.duration);
  };

  const handleEnded = () => {
    nextSong();
  };

  return (
    <audio
      ref={audioRef}
      onTimeUpdate={handleTimeUpdate}
      onLoadedMetadata={handleLoadedMetadata}
      onEnded={handleEnded}
      crossOrigin="anonymous" // Essential for Web Audio API analyze (CORS validation)
      className="hidden"
    />
  );
};
export default AudioEngine;
