import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  radius: number;
  color: string;
  glowColor: string;
  alpha: number;
  baseAlpha: number;
  pulsePhase: number;
  pulseSpeed: number;
}

interface HeroParticlesProps {
  className?: string;
  particleDensity?: number; // approx count scale
}

const PARTICLE_COLORS = [
  { fill: 'rgba(168, 85, 247, ', glow: 'rgba(168, 85, 247, 0.4)' }, // Violet
  { fill: 'rgba(129, 140, 248, ', glow: 'rgba(99, 102, 241, 0.4)' }, // Indigo
  { fill: 'rgba(56, 189, 248, ', glow: 'rgba(56, 189, 248, 0.35)' }, // Cyan
  { fill: 'rgba(52, 211, 153, ', glow: 'rgba(52, 211, 153, 0.3)' },  // Emerald
];

export const HeroParticles: React.FC<HeroParticlesProps> = ({
  className = '',
  particleDensity = 60,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    // Mouse state with smooth target interpolation
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      isHovered: false,
      radius: 150, // interaction proximity radius
    };

    // Calculate particles based on screen width
    const initParticles = () => {
      const isMobile = width < 768;
      const count = isMobile ? Math.floor(particleDensity * 0.45) : particleDensity;
      particles = [];

      for (let i = 0; i < count; i++) {
        const colorConfig = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
        const baseRadius = Math.random() * 1.6 + 1.0; // 1.0px to 2.6px
        const baseAlpha = Math.random() * 0.45 + 0.25; // 0.25 to 0.70

        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.55,
          vy: (Math.random() - 0.5) * 0.55,
          baseRadius,
          radius: baseRadius,
          color: colorConfig.fill,
          glowColor: colorConfig.glow,
          alpha: baseAlpha,
          baseAlpha,
          pulsePhase: Math.random() * Math.PI * 2,
          pulseSpeed: 0.015 + Math.random() * 0.02,
        });
      }
    };

    const handleResize = () => {
      if (!canvas || !container) return;
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(1, 0, 0, 1, 0, 0); // Reset transform
      ctx.scale(dpr, dpr);

      initParticles();
    };

    handleResize();

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    // Pause canvas loop when out of viewport for optimal performance
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    // Mouse movement listeners
    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      if (
        clientX >= -50 &&
        clientX <= rect.width + 50 &&
        clientY >= -50 &&
        clientY <= rect.height + 50
      ) {
        mouse.targetX = clientX;
        mouse.targetY = clientY;
        mouse.isHovered = true;
      } else {
        mouse.isHovered = false;
        mouse.targetX = -1000;
        mouse.targetY = -1000;
      }
    };

    const handleMouseLeave = () => {
      mouse.isHovered = false;
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    // Animation loop
    const render = () => {
      if (isVisible && width > 0 && height > 0) {
        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Smoothly interpolate mouse position for fluid cinematic feel
        mouse.x += (mouse.targetX - mouse.x) * 0.12;
        mouse.y += (mouse.targetY - mouse.y) * 0.12;

        const maxConnectDist = width < 768 ? 75 : 105;
        const maxMouseDist = 135;

        // 1. Draw Constellation lines between nearby particles
        for (let i = 0; i < particles.length; i++) {
          const p1 = particles[i];

          for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < maxConnectDist) {
              const lineAlpha = (1 - dist / maxConnectDist) * 0.18;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(167, 139, 250, ${lineAlpha.toFixed(3)})`;
              ctx.lineWidth = 0.65;
              ctx.stroke();
            }
          }

          // 2. Interactive line connection to mouse pointer
          if (mouse.isHovered) {
            const mdx = p1.x - mouse.x;
            const mdy = p1.y - mouse.y;
            const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

            if (mdist < maxMouseDist) {
              const mouseBeamAlpha = (1 - mdist / maxMouseDist) * 0.32;
              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(mouse.x, mouse.y);
              ctx.strokeStyle = `rgba(147, 197, 253, ${mouseBeamAlpha.toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();

              // Subtle magnetic nudge toward mouse
              const force = (1 - mdist / maxMouseDist) * 0.45;
              p1.x -= (mdx / mdist) * force;
              p1.y -= (mdy / mdist) * force;
            }
          }
        }

        // 3. Update & render particles
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];

          // Harmonic pulse
          p.pulsePhase += p.pulseSpeed;
          const pulseFactor = Math.sin(p.pulsePhase) * 0.25;
          p.alpha = Math.max(0.1, Math.min(0.9, p.baseAlpha + pulseFactor));
          p.radius = p.baseRadius * (1 + pulseFactor * 0.35);

          // Position drift
          p.x += p.vx;
          p.y += p.vy;

          // Wrap edges smoothly
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;

          // Draw particle glow aura
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = p.glowColor;
          ctx.fill();

          // Draw core particle
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `${p.color}${p.alpha.toFixed(2)})`;
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, [particleDensity]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none overflow-hidden z-0 select-none ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block opacity-85 transition-opacity duration-1000"
      />
    </div>
  );
};
