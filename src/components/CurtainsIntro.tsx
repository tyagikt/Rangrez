import React, { useEffect, useRef, useState } from 'react';
import { BrandLogo } from './BrandLogo';

interface CurtainsIntroProps {
  onComplete?: () => void;
  replayTrigger?: number;
}

export const CurtainsIntro: React.FC<CurtainsIntroProps> = ({ onComplete, replayTrigger = 0 }) => {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>('closed');
  const [isSkipped, setIsSkipped] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Restart intro whenever replayTrigger increments
  useEffect(() => {
    if (replayTrigger > 0) {
      setPhase('closed');
      setIsSkipped(false);
    }
  }, [replayTrigger]);

  // Main Parting Timeline
  useEffect(() => {
    if (isSkipped) {
      setPhase('done');
      onComplete?.();
      return;
    }

    // Phase 1: Curtains are closed, royal crest appears and glows (0 - 1.2s)
    const openTimer = setTimeout(() => {
      setPhase('opening');
    }, 1400);

    // Phase 2: Curtains have parted completely, remove from DOM view (3.2s)
    const finishTimer = setTimeout(() => {
      setPhase('done');
      onComplete?.();
    }, 3400);

    return () => {
      clearTimeout(openTimer);
      clearTimeout(finishTimer);
    };
  }, [isSkipped, replayTrigger, onComplete]);

  // Ambient Golden Palace Dust Particles
  useEffect(() => {
    if (phase === 'done') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Generate gold dust specks
    const particleCount = window.innerWidth < 768 ? 45 : 90;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 2.2 + 0.6,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -(Math.random() * 0.6 + 0.2),
      opacity: Math.random() * 0.75 + 0.25,
      pulse: Math.random() * Math.PI,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.pulse += 0.03;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const currentOpacity = p.opacity * (0.6 + 0.4 * Math.sin(p.pulse));

        // Draw glowing gold particle
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 2);
        grad.addColorStop(0, `rgba(255, 240, 200, ${currentOpacity})`);
        grad.addColorStop(0.5, `rgba(212, 175, 55, ${currentOpacity * 0.7})`);
        grad.addColorStop(1, 'rgba(212, 175, 55, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 2, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [phase]);

  if (phase === 'done') return null;

  const isOpening = phase === 'opening';

  return (
    <div 
      className="fixed inset-0 z-50 overflow-hidden pointer-events-auto select-none transition-opacity duration-700"
      style={{
        opacity: isOpening ? 0 : 1,
        pointerEvents: isOpening ? 'none' : 'auto',
      }}
    >
      {/* 1. Dust Specks Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-30 pointer-events-none"
      />

      {/* 2. Central Golden Ambient Glow & Lens Flare */}
      <div 
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none transition-all duration-1000 ${
          isOpening ? 'opacity-0 scale-150' : 'opacity-100 scale-100'
        }`}
      >
        <div className="w-[50vw] max-w-[650px] h-[50vh] max-h-[500px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(230,185,110,0.35)_0%,rgba(180,130,60,0.14)_45%,transparent_75%)] blur-2xl" />
      </div>

      {/* 3. Center Emblem Reveal during closed state */}
      <div 
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-35 flex flex-col items-center pointer-events-none transition-all duration-1000 ${
          isOpening ? 'opacity-0 scale-90 -translate-y-20' : 'opacity-100 scale-100'
        }`}
      >
        <BrandLogo size="large" />
        <p className="mt-4 font-serif italic text-sm sm:text-base text-[#eccf8b] tracking-wider animate-pulse">
          A story in every drape.
        </p>
      </div>

      {/* 4. LEFT CURTAIN PANEL */}
      <div
        className="absolute top-0 bottom-0 left-0 w-[55vw] z-10 transition-transform duration-[1900ms] ease-[cubic-bezier(0.22,0.08,0.34,1)] will-change-transform"
        style={{
          transform: isOpening ? 'translateX(-110%)' : 'translateX(0%)',
        }}
      >
        <div className="relative w-full h-full flex">
          {/* 7 Organic Fabric Folds with Velvet Gradient */}
          {[1.18, 0.88, 1.06, 0.98, 1.24, 0.9, 1.1].map((flexGrow, index) => (
            <div
              key={`fold-l-${index}`}
              className="h-full relative"
              style={{
                flex: `${flexGrow} 1 0`,
                background: 'linear-gradient(90deg, #180306 0%, #350c13 16%, #551d25 34%, #6c2b34 48%, #572029 62%, #310c13 82%, #1b0407 100%)',
                boxShadow: 'inset 0 0 45px rgba(0, 0, 0, 0.85)',
              }}
            >
              {/* Velvet Sheen Highlight */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, rgba(255, 214, 150, 0.12) 0%, rgba(255, 214, 150, 0.03) 25%, transparent 60%, rgba(10, 2, 4, 0.6) 100%)',
                }}
              />
            </div>
          ))}

          {/* Right Edge Shadow */}
          <div 
            className="absolute top-0 bottom-0 right-0 w-[12%] pointer-events-none"
            style={{
              background: 'linear-gradient(270deg, rgba(5, 0, 1, 0.85) 0%, transparent 100%)',
            }}
          />

          {/* Bottom Hem Shadow */}
          <div 
            className="absolute left-0 right-0 bottom-0 h-32 pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, rgba(8, 1, 3, 0.88) 100%)',
            }}
          />
        </div>
      </div>

      {/* 5. RIGHT CURTAIN PANEL */}
      <div
        className="absolute top-0 bottom-0 right-0 w-[55vw] z-10 transition-transform duration-[1900ms] ease-[cubic-bezier(0.22,0.08,0.34,1)] will-change-transform"
        style={{
          transform: isOpening ? 'translateX(110%)' : 'translateX(0%)',
        }}
      >
        <div className="relative w-full h-full flex">
          {/* 7 Organic Fabric Folds with Velvet Gradient */}
          {[1.1, 0.9, 1.24, 0.98, 1.06, 0.88, 1.18].map((flexGrow, index) => (
            <div
              key={`fold-r-${index}`}
              className="h-full relative"
              style={{
                flex: `${flexGrow} 1 0`,
                background: 'linear-gradient(90deg, #1b0407 0%, #310c13 18%, #572029 38%, #6c2b34 52%, #551d25 66%, #350c13 84%, #180306 100%)',
                boxShadow: 'inset 0 0 45px rgba(0, 0, 0, 0.85)',
              }}
            >
              {/* Velvet Sheen Highlight */}
              <div 
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'linear-gradient(180deg, rgba(255, 214, 150, 0.12) 0%, rgba(255, 214, 150, 0.03) 25%, transparent 60%, rgba(10, 2, 4, 0.6) 100%)',
                }}
              />
            </div>
          ))}

          {/* Left Edge Shadow */}
          <div 
            className="absolute top-0 bottom-0 left-0 w-[12%] pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, rgba(5, 0, 1, 0.85) 0%, transparent 100%)',
            }}
          />

          {/* Bottom Hem Shadow */}
          <div 
            className="absolute left-0 right-0 bottom-0 h-32 pointer-events-none"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, rgba(8, 1, 3, 0.88) 100%)',
            }}
          />
        </div>
      </div>

      {/* 6. Skip Intro Button in Bottom Right */}
      <button
        onClick={() => setIsSkipped(true)}
        className="absolute bottom-8 right-8 z-40 px-5 py-2 rounded-full bg-[#120508]/80 hover:bg-[#c9a35f] text-[#efe4c8] hover:text-[#0b150e] border border-[#c9a35f]/50 hover:border-[#eccf8b] font-sans text-[10px] tracking-[0.24em] uppercase transition-all duration-300 cursor-pointer shadow-lg backdrop-blur-sm"
      >
        Skip Intro &rarr;
      </button>

    </div>
  );
};
