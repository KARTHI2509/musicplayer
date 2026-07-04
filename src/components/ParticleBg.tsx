import React, { useEffect, useRef } from 'react';
import { useMusicStore } from '../store/useMusicStore';

export const ParticleBg: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isPlaying, analyserNode } = useMusicStore();
  const animationFrameId = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle class definition
    interface Particle {
      x: number;
      y: number;
      size: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      decay: number;
    }

    const particles: Particle[] = [];
    const maxParticles = 65;

    const colors = [
      'rgba(139, 92, 246, ', // Purple
      'rgba(59, 130, 246, ',  // Blue
      'rgba(236, 72, 153, ',  // Pink
      'rgba(96, 165, 250, ',  // Neon Blue
    ];

    // Create initial particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.4,
        speedY: (Math.random() - 0.5) * 0.4 - 0.2, // drifting upwards slightly
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.1,
        decay: Math.random() * 0.002 + 0.001
      });
    }

    // Web Audio data array
    let dataArray = new Uint8Array(0);
    if (analyserNode) {
      analyserNode.fftSize = 64;
      dataArray = new Uint8Array(analyserNode.frequencyBinCount);
    }

    const render = () => {
      // Clear with slight trailing effect
      ctx.fillStyle = 'rgba(5, 5, 8, 0.25)';
      ctx.fillRect(0, 0, width, height);

      // Get beat energy if playing and analyser is ready
      let beatFactor = 1;
      if (isPlaying && analyserNode) {
        analyserNode.getByteFrequencyData(dataArray);
        // Calculate average energy in lower bands (bass)
        let sum = 0;
        const subBassCount = Math.min(8, dataArray.length);
        for (let i = 0; i < subBassCount; i++) {
          sum += dataArray[i];
        }
        const avg = sum / subBassCount;
        beatFactor = 1 + (avg / 255) * 0.35; // boost up to 35%
      }

      // Render & update particles
      particles.forEach((p) => {
        const finalSize = p.size * beatFactor;
        
        // Draw inner core circle
        ctx.beginPath();
        ctx.arc(p.x, p.y, finalSize, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();

        // Draw outer glow circle with lower opacity (much faster than canvas shadowBlur)
        ctx.beginPath();
        ctx.arc(p.x, p.y, finalSize * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha * 0.25})`;
        ctx.fill();

        // Update positions
        p.x += p.speedX * beatFactor;
        p.y += p.speedY * beatFactor;

        // Wrap around boundaries
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) {
          p.y = height;
          p.alpha = Math.random() * 0.5 + 0.1;
        }
        if (p.y > height) p.y = 0;
      });

      animationFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isPlaying, analyserNode]);

  return (
    <div className="absolute inset-0 -z-20 overflow-hidden pointer-events-none">
      {/* Canvas for particles */}
      <canvas ref={canvasRef} className="absolute inset-0 block" />

      {/* Floating blurred light blobs */}
      <div className="absolute top-[10%] left-[20%] w-[35vw] h-[35vw] rounded-full bg-brand-purple/10 filter blur-[100px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-[20%] right-[15%] w-[40vw] h-[40vw] rounded-full bg-brand-blue/10 filter blur-[120px] animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[40%] right-[35%] w-[25vw] h-[25vw] rounded-full bg-pink-500/5 filter blur-[80px] animate-pulse pointer-events-none" style={{ animationDelay: '4s' }} />

      {/* Noise overlay */}
      <div className="absolute inset-0 bg-noise-pattern opacity-10 pointer-events-none" />
    </div>
  );
};
export default ParticleBg;
