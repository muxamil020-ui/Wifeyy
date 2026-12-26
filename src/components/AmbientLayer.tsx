import React from 'react';

interface AmbientLayerProps {
  intensity?: 'soft' | 'celebration';
}

const FLOATING_HEARTS = [
  { left: '6%', size: 16, delay: '0s', dur: '17s', drift: '28px', rot: '16deg', opacity: 0.36, color: '#FF69A6' },
  { left: '16%', size: 11, delay: '4s', dur: '21s', drift: '-22px', rot: '-14deg', opacity: 0.28, color: '#E75480' },
  { left: '28%', size: 14, delay: '9s', dur: '19s', drift: '20px', rot: '22deg', opacity: 0.26, color: '#FF69A6' },
  { left: '42%', size: 10, delay: '2s', dur: '23s', drift: '-18px', rot: '-20deg', opacity: 0.22, color: '#B76E79' },
  { left: '58%', size: 15, delay: '6s', dur: '18s', drift: '30px', rot: '12deg', opacity: 0.3, color: '#FF69A6' },
  { left: '72%', size: 12, delay: '11s', dur: '20s', drift: '-26px', rot: '-18deg', opacity: 0.32, color: '#E75480' },
  { left: '84%', size: 18, delay: '3s', dur: '16s', drift: '-16px', rot: '14deg', opacity: 0.34, color: '#FF69A6' },
  { left: '93%', size: 11, delay: '8s', dur: '22s', drift: '-28px', rot: '-12deg', opacity: 0.28, color: '#B76E79' },
];

const FALLING_PETALS = [
  { left: '9%', size: 14, delay: '0s', dur: '15s', drift: '48px', opacity: 0.65, color: '#FFC0D9' },
  { left: '22%', size: 12, delay: '5s', dur: '18s', drift: '-38px', opacity: 0.52, color: '#FFD6E7' },
  { left: '36%', size: 16, delay: '2s', dur: '16s', drift: '52px', opacity: 0.58, color: '#FFA8CA' },
  { left: '50%', size: 11, delay: '9s', dur: '19s', drift: '-42px', opacity: 0.48, color: '#FFC0D9' },
  { left: '64%', size: 15, delay: '3s', dur: '17s', drift: '36px', opacity: 0.62, color: '#FFB3D1' },
  { left: '77%', size: 13, delay: '7s', dur: '14s', drift: '-50px', opacity: 0.55, color: '#FFD6E7' },
  { left: '89%', size: 15, delay: '1s', dur: '18s', drift: '-34px', opacity: 0.6, color: '#FFC0D9' },
  { left: '4%', size: 12, delay: '11s', dur: '20s', drift: '44px', opacity: 0.5, color: '#FFA8CA' },
];

const TWINKLE_STARS = [
  { top: '10%', left: '12%', size: 14, delay: '0s', dur: '3.6s' },
  { top: '18%', left: '86%', size: 16, delay: '1.2s', dur: '4.1s' },
  { top: '34%', left: '7%', size: 11, delay: '2.1s', dur: '3.3s' },
  { top: '28%', left: '78%', size: 10, delay: '0.6s', dur: '4.4s' },
  { top: '62%', left: '10%', size: 15, delay: '1.8s', dur: '3.8s' },
  { top: '74%', left: '88%', size: 13, delay: '0.4s', dur: '4.0s' },
  { top: '86%', left: '22%', size: 12, delay: '2.4s', dur: '3.5s' },
  { top: '14%', left: '48%', size: 10, delay: '1.5s', dur: '4.6s' },
  { top: '52%', left: '92%', size: 12, delay: '2.8s', dur: '3.7s' },
  { top: '82%', left: '66%', size: 11, delay: '0.9s', dur: '4.2s' },
];

const BUTTERFLIES = [
  { y: '22vh', scale: 0.9, delay: '0s', dur: '22s', colorA: '#FF9EC7', colorB: '#FFE0EE' },
  { y: '64vh', scale: 0.72, delay: '9s', dur: '26s', colorA: '#F48FB1', colorB: '#FFD6E7' },
  { y: '40vh', scale: 0.65, delay: '16s', dur: '24s', colorA: '#E79CB1', colorB: '#FFF0F6' },
];

export const AmbientLayer: React.FC<AmbientLayerProps> = ({ intensity = 'soft' }) => {
  const showExtra = intensity === 'celebration';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Dreamy generated fine-art pastel backdrop */}
      <img
        src="/src/assets/images/blush_backdrop_petals_1798294859775.jpg"
        alt=""
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover opacity-55 mix-blend-multiply"
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = 'none';
        }}
      />

      {/* Soft atmospheric light orbs */}
      <div
        className="absolute -top-24 -left-24 h-96 w-96 rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #FFFFFF 0%, #FFD6E7 55%, transparent 80%)' }}
      />
      <div
        className="absolute -bottom-28 -right-24 h-[28rem] w-[28rem] rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, #FFC0D9 0%, #FFE4EF 55%, transparent 80%)' }}
      />

      {/* Twinkling rose-gold sparkles */}
      {TWINKLE_STARS.map((s, i) => (
        <svg
          key={`star-${i}`}
          width={s.size}
          height={s.size}
          viewBox="0 0 24 24"
          className="absolute"
          style={{
            top: s.top,
            left: s.left,
            animation: `twinkle ${s.dur} ease-in-out ${s.delay} infinite`,
          }}
        >
          <path
            d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
            fill="#B76E79"
            fillOpacity="0.65"
          />
          <path
            d="M12 4L13.6 10.4L20 12L13.6 13.6L12 20L10.4 13.6L4 12L10.4 10.4L12 4Z"
            fill="#FFFFFF"
            fillOpacity="0.9"
          />
        </svg>
      ))}

      {/* Floating hearts */}
      {FLOATING_HEARTS.map((h, i) => (
        <svg
          key={`heart-${i}`}
          width={h.size}
          height={h.size}
          viewBox="0 0 24 24"
          className="absolute -bottom-10"
          style={
            {
              left: h.left,
              '--p-drift': h.drift,
              '--p-rot': h.rot,
              '--p-opacity': showExtra ? Math.min(h.opacity + 0.14, 0.72) : h.opacity,
              animation: `floatUp ${h.dur} linear ${h.delay} infinite`,
            } as React.CSSProperties
          }
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
            fill={h.color}
          />
        </svg>
      ))}

      {/* Falling delicate rose petals */}
      {FALLING_PETALS.map((p, i) => (
        <svg
          key={`petal-${i}`}
          width={p.size}
          height={p.size * 1.25}
          viewBox="0 0 20 26"
          className="absolute -top-8"
          style={
            {
              left: p.left,
              '--p-drift': p.drift,
              '--p-opacity': showExtra ? Math.min(p.opacity + 0.15, 0.85) : p.opacity,
              animation: `petalFall ${p.dur} linear ${p.delay} infinite`,
            } as React.CSSProperties
          }
        >
          <path
            d="M10 1C15.5 4 19 10.5 17 17.5C15.5 22.8 12.5 25 10 25C7.5 25 4.5 22.8 3 17.5C1 10.5 4.5 4 10 1Z"
            fill={p.color}
            fillOpacity="0.88"
          />
        </svg>
      ))}

      {/* Graceful flying butterflies */}
      {BUTTERFLIES.map((b, i) => (
        <div
          key={`bf-${i}`}
          className="absolute top-0 left-0"
          style={
            {
              '--b-y': b.y,
              perspective: '240px',
              animation: `butterflyGlide ${b.dur} ease-in-out ${b.delay} infinite`,
            } as React.CSSProperties
          }
        >
          <svg
            width={Math.round(34 * b.scale)}
            height={Math.round(28 * b.scale)}
            viewBox="0 0 40 32"
            className="overflow-visible drop-shadow-sm"
          >
            <g style={{ transformOrigin: '20px 16px', animation: 'wingFlapLeft 0.55s ease-in-out infinite' }}>
              <path
                d="M19 15C13 4 2 4 3 14C4 21 13 21 19 17Z"
                fill={b.colorA}
                fillOpacity="0.72"
              />
              <path
                d="M19 18C13 20 8 27 12 29C16 30 19 25 19 19Z"
                fill={b.colorB}
                fillOpacity="0.82"
              />
            </g>
            <g style={{ transformOrigin: '21px 16px', animation: 'wingFlapRight 0.55s ease-in-out infinite' }}>
              <path
                d="M21 15C27 4 38 4 37 14C36 21 27 21 21 17Z"
                fill={b.colorA}
                fillOpacity="0.72"
              />
              <path
                d="M21 18C27 20 32 27 28 29C24 30 21 25 21 19Z"
                fill={b.colorB}
                fillOpacity="0.82"
              />
            </g>
            <ellipse cx="20" cy="17" rx="1.2" ry="6" fill="#8A4A62" fillOpacity="0.65" />
          </svg>
        </div>
      ))}
    </div>
  );
};
