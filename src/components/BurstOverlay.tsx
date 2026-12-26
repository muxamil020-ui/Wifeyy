import React, { useEffect, useState } from 'react';

export interface BurstRequest {
  id: number;
  x: number; // viewport %
  y: number; // viewport %
  kind: 'hearts' | 'celebration' | 'balloon';
}

interface Particle {
  id: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
  rot: number;
  delay: number;
  dur: number;
  scale: number;
  color: string;
  shape: 'heart' | 'petal' | 'sparkle' | 'confetti';
}

const COLORS = ['#FF69A6', '#E75480', '#FFC0D9', '#FFD6E7', '#B76E79', '#FFFFFF', '#F6D39A'];

function generateParticles(req: BurstRequest): Particle[] {
  const count = req.kind === 'celebration' ? 52 : req.kind === 'hearts' ? 32 : 16;
  const particles: Particle[] = [];

  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
    const distance =
      req.kind === 'celebration'
        ? 90 + Math.random() * 240
        : req.kind === 'hearts'
        ? 70 + Math.random() * 190
        : 45 + Math.random() * 105;

    const shapes: Particle['shape'][] =
      req.kind === 'celebration'
        ? ['heart', 'petal', 'sparkle', 'confetti']
        : req.kind === 'hearts'
        ? ['heart', 'sparkle', 'petal']
        : ['heart', 'sparkle'];

    const shape = shapes[i % shapes.length];
    particles.push({
      id: `${req.id}-${i}`,
      x: req.x,
      y: req.y,
      dx: Math.cos(angle) * distance,
      dy: Math.sin(angle) * distance - (req.kind === 'celebration' ? 40 : 18),
      size: shape === 'confetti' ? 9 + Math.random() * 6 : 12 + Math.random() * 12,
      rot: (Math.random() - 0.5) * 320,
      delay: Math.random() * 140,
      dur: 900 + Math.random() * 650,
      scale: 0.7 + Math.random() * 0.65,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      shape,
    });
  }

  return particles;
}

interface BurstOverlayProps {
  burst: BurstRequest | null;
}

export const BurstOverlay: React.FC<BurstOverlayProps> = ({ burst }) => {
  const [batches, setBatches] = useState<Array<{ id: number; particles: Particle[] }>>([]);

  useEffect(() => {
    if (!burst) return;
    const nextBatch = { id: burst.id, particles: generateParticles(burst) };
    setBatches((prev) => [...prev.slice(-3), nextBatch]);

    const timeout = window.setTimeout(() => {
      setBatches((prev) => prev.filter((b) => b.id !== nextBatch.id));
    }, 2000);

    return () => window.clearTimeout(timeout);
  }, [burst]);

  if (batches.length === 0) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {batches.map((batch) =>
        batch.particles.map((p) => (
          <div
            key={p.id}
            className="absolute"
            style={
              {
                left: `${p.x}%`,
                top: `${p.y}%`,
                '--bx': `${p.dx}px`,
                '--by': `${p.dy}px`,
                '--brot': `${p.rot}deg`,
                '--bscale': p.scale,
                animation: `burstFly ${p.dur}ms cubic-bezier(0.16, 1, 0.3, 1) ${p.delay}ms forwards`,
              } as React.CSSProperties
            }
          >
            {p.shape === 'heart' && (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24">
                <path
                  d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                  fill={p.color}
                />
              </svg>
            )}
            {p.shape === 'sparkle' && (
              <svg width={p.size} height={p.size} viewBox="0 0 24 24">
                <path
                  d="M12 1L14.5 9.5L23 12L14.5 14.5L12 23L9.5 14.5L1 12L9.5 9.5L12 1Z"
                  fill={p.color}
                />
              </svg>
            )}
            {p.shape === 'petal' && (
              <svg width={p.size} height={p.size * 1.2} viewBox="0 0 20 26">
                <path
                  d="M10 1C15.5 4 19 10.5 17 17.5C15.5 22.8 12.5 25 10 25C7.5 25 4.5 22.8 3 17.5C1 10.5 4.5 4 10 1Z"
                  fill={p.color}
                />
              </svg>
            )}
            {p.shape === 'confetti' && (
              <div
                style={{
                  width: p.size,
                  height: p.size * 0.45,
                  backgroundColor: p.color,
                  borderRadius: '2px',
                }}
              />
            )}
          </div>
        ))
      )}
    </div>
  );
};
