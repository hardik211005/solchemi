'use client'
import { useEffect, useRef } from 'react';

export default function SteamParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: { x: number; y: number; r: number; op: number; dy: number; offset: number; speed: number }[] = [];
    let animationFrameId: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const numParticles = 15;
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: canvas.height * 0.5 + Math.random() * (canvas.height * 0.5),
          r: 4 + Math.random() * 8, // 4-12px radius
          op: 0.05 + Math.random() * 0.1, // 0.05-0.15 opacity
          dy: 0.2 + Math.random() * 0.5, // upward speed
          offset: Math.random() * 100, // sine wave offset
          speed: 0.01 + Math.random() * 0.02, // sine wave speed
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        p.y -= p.dy;
        p.x += Math.sin(p.offset) * 0.5; // slight horizontal drift
        p.offset += p.speed;

        // Reset if float out of top or fully faded
        // Simulating the `@keyframes floatUp` behavior through fading out as it goes up
        const fadeStart = canvas.height * 0.8;
        const fadeEnd = canvas.height * 0.2;
        let currentOpacity = p.op;

        if (p.y < fadeEnd) currentOpacity = 0;
        else if (p.y < fadeStart) {
          currentOpacity = p.op * ((p.y - fadeEnd) / (fadeStart - fadeEnd));
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${currentOpacity})`;
        ctx.fill();

        if (p.y + p.r < 0 || currentOpacity <= 0) {
           p.y = canvas.height + 20;
           p.x = Math.random() * canvas.width;
           p.op = 0.05 + Math.random() * 0.1;
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 pointer-events-none z-10"
    />
  );
}
