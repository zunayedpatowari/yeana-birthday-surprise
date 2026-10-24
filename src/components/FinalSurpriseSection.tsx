import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles, Star, Moon, Heart } from 'lucide-react';
import { sounds } from '../utils/soundEffects';

interface FinalSurpriseSectionProps {
  onReplay: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
}

export const FinalSurpriseSection: React.FC<FinalSurpriseSectionProps> = ({ onReplay }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);
  const [burstCount, setBurstCount] = useState(0);

  // Curated shades of rose pink, blush, champagne cream, and peach
  const colors = ['#FDA4AF', '#FB7185', '#F472B6', '#FBCFE8', '#FFF1F2', '#FDE68A', '#FFFFFF'];

  const createBurst = (x: number, y: number, count = 35) => {
    sounds.playChime(784 + Math.random() * 250, 0.9, 0.04, 'sine');
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 3.2 + 0.8;
      newParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1,
        decay: Math.random() * 0.015 + 0.012,
        size: Math.random() * 2.2 + 1.2,
      });
    }
    particlesRef.current.push(...newParticles);
    setBurstCount((prev) => prev + 1);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 650);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    createBurst(width * 0.5, height * 0.35, 35);

    const interval = setInterval(() => {
      const rx = Math.random() * width * 0.8 + width * 0.1;
      const ry = Math.random() * height * 0.45 + height * 0.15;
      createBurst(rx, ry, 28);
    }, 3000);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const activeParticles: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.alpha -= p.decay;

        if (p.alpha > 0.05) {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.shadowBlur = 8;
          ctx.shadowColor = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
          activeParticles.push(p);
        }
      }
      particlesRef.current = activeParticles;
      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(interval);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    createBurst(x, y, 40);
  };

  const handleCanvasTouch = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const touch = e.touches[0];
    if (touch) {
      const x = touch.clientX - rect.left;
      const y = touch.clientY - rect.top;
      createBurst(x, y, 36);
    }
  };

  return (
    <section
      id="finale"
      className="relative min-h-[580px] sm:min-h-[660px] bg-gradient-to-b from-[#31101E] via-[#4A182E] to-[#200A14] text-white py-16 sm:py-24 overflow-hidden flex items-center justify-center"
    >
      {/* Background Interactive Pink Fireworks Canvas */}
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onTouchStart={handleCanvasTouch}
        className="absolute inset-0 w-full h-full cursor-pointer z-10 touch-manipulation"
        title="Tap or click anywhere to launch pink sparks for Yeana!"
      />

      {/* Decorative Soft Pink Moon in Sky */}
      <div className="absolute top-6 sm:top-10 right-6 sm:right-12 text-rose-200/25 pointer-events-none" aria-hidden="true">
        <Moon className="w-12 h-12 sm:w-16 sm:h-16 blur-[1px]" />
      </div>

      <div className="relative z-20 max-w-2xl mx-auto px-4 sm:px-6 text-center pointer-events-auto">
        {/* Subtle badge tag */}
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-rose-300/20 text-[11px] sm:text-xs text-rose-200 font-sans-magic mb-5 sm:mb-6">
          <Star className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-rose-300 fill-rose-300 shrink-0" />
          <span>Under The Starlit Canopy</span>
        </div>

        {/* Required Headline: “Happy Birthday, Yeana!” */}
        <h2 className="font-serif-magic text-3xl sm:text-5xl md:text-6xl font-normal leading-[1.18] text-white mb-3 sm:mb-4 text-balance tracking-tight">
          Happy Birthday, Yeana!
        </h2>

        {/* Required Reveal Message */}
        <p className="font-serif-magic text-xl sm:text-2xl md:text-3xl text-rose-200 italic font-medium max-w-xl mx-auto leading-relaxed mb-5 sm:mb-6 px-2">
          &ldquo;May your life always have a little more magic, a lot more happiness, and countless beautiful surprises.&rdquo;
        </p>

        {/* Required Signature: “Made especially for you by Anjum Zinat ♡” */}
        <div className="mb-2 sm:mb-3 font-handwriting text-2xl sm:text-4xl text-rose-200 px-2">
          Made especially for you by Anjum Zinat ♡
        </div>

        {/* Subtle signature required by brief: “Your birthday surprise was made by Anjum Zinat ♡” */}
        <p className="text-[11px] sm:text-xs text-rose-200/60 font-sans-magic mb-6 sm:mb-8">
          Your birthday surprise was made by Anjum Zinat ♡
        </p>

        {/* Mobile-Friendly Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-sm sm:max-w-none mx-auto">
          <button
            onClick={() => {
              if (canvasRef.current) {
                const w = canvasRef.current.width;
                const h = canvasRef.current.height;
                createBurst(w * 0.5, h * 0.4, 45);
              }
            }}
            className="w-full sm:w-auto min-h-[46px] justify-center inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 active:bg-white/30 border border-rose-300/30 text-rose-100 text-xs font-medium transition-all backdrop-blur-sm cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-rose-300 shrink-0" />
            <span>Launch Starlight Spark ({burstCount})</span>
          </button>

          <button
            onClick={onReplay}
            className="w-full sm:w-auto min-h-[46px] justify-center inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-rose-500 via-rose-600 to-rose-500 hover:from-rose-600 hover:to-rose-700 active:scale-98 text-white text-xs font-medium shadow-lg hover:shadow-rose-500/40 transition-all cursor-pointer transform hover:-translate-y-0.5"
          >
            <RotateCcw className="w-4 h-4 text-white shrink-0" />
            <span>Experience Surprise Again</span>
          </button>
        </div>

        <p className="mt-4 sm:mt-5 text-[11px] sm:text-xs text-rose-200/50 font-sans-magic px-3">
          Tap or click anywhere in the night sky to launch sparks for Yeana ✨
        </p>
      </div>
    </section>
  );
};

