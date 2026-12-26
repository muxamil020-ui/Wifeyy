import React, { useEffect, useRef, useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface OpeningCountdownProps {
  onComplete: () => void;
  onTriggerBurst: (x: number, y: number, kind: 'hearts' | 'celebration') => void;
}

const TEDDY_IMG = '/src/assets/images/teddy_pink_heart_1798294858772.jpg';

export const OpeningCountdown: React.FC<OpeningCountdownProps> = ({
  onComplete,
  onTriggerBurst,
}) => {
  const [isFlipping, setIsFlipping] = useState(false);
  const [showCelebrationText, setShowCelebrationText] = useState(false);
  const timersRef = useRef<number[]>([]);
  const completedRef = useRef(false);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const proceed = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    clearTimers();
    onComplete();
  };

  const handleOpen = () => {
    if (isFlipping) {
      if (showCelebrationText) {
        proceed();
      }
      return;
    }

    setIsFlipping(true);
    audioEngine.playSparkleChord();
    onTriggerBurst(50, 44, 'celebration');

    timersRef.current.push(
      window.setTimeout(() => {
        setShowCelebrationText(true);
        onTriggerBurst(30, 38, 'hearts');
        onTriggerBurst(70, 38, 'hearts');
      }, 700)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        onTriggerBurst(50, 34, 'celebration');
      }, 2400)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        proceed();
      }, 5000)
    );
  };

  return (
    <section
      className="anim-screen-enter relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-16 sm:px-8"
      aria-label="Birthday Countdown"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        {/* Quiet poetic opening kicker */}
        <p className="mb-3 font-letter text-sm italic tracking-wide text-[#8A4A62] sm:text-base">
          A little tradition, kept since 2023
        </p>

        {/* Cursive title */}
        <h1
          className="mb-8 font-cursive text-5xl leading-tight text-[#5C2238] text-glow-pink sm:text-6xl md:text-7xl"
          style={{ textWrap: 'balance' }}
        >
          For Someone Special
        </h1>

        {/* Center composition: gentle teddy vignette + glass calendar + rose motif */}
        <div className="relative flex w-full flex-col items-center justify-center gap-8 md:flex-row md:gap-12">
          {/* Left heirloom teddy bear vignette (visible md+) */}
          <div className="hidden w-40 shrink-0 flex-col items-center md:flex lg:w-44">
            <div className="overflow-hidden rounded-full border-2 border-white/85 bg-[#FFE4EF] p-1.5 shadow-[0_18px_40px_-14px_rgba(183,110,121,0.38)]">
              <img
                src={TEDDY_IMG}
                alt="Soft plush teddy bear holding a pink velvet heart"
                referrerPolicy="no-referrer"
                className="aspect-square w-full rounded-full object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
            <p className="mt-3 font-letter text-xs italic text-[#8A4A62]">
              Held close in thought
            </p>
          </div>

          {/* Interactive Glass Calendar */}
          <button
            type="button"
            onClick={handleOpen}
            aria-label="Flip calendar from 30 December 2026 to 31 December 2026"
            className="calendar-stage group relative w-full max-w-[290px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E75480] sm:max-w-[320px]"
          >
            {/* Top spiral binding rings */}
            <div className="pointer-events-none relative z-20 -mb-3 flex justify-center gap-9">
              {[0, 1, 2].map((ring) => (
                <span
                  key={ring}
                  className="h-7 w-3.5 rounded-full border-[3px] border-[#B76E79] bg-gradient-to-b from-white to-[#FFD6E7] shadow-sm"
                />
              ))}
            </div>

            {/* Layered calendar stack */}
            <div className="relative h-[300px] w-full sm:h-[326px]">
              {/* Back glowing layer */}
              <div
                aria-hidden="true"
                className="absolute inset-x-3 -bottom-2.5 top-4 rounded-[28px] bg-[#FFC0D9]/55 blur-[1px]"
              />

              {/* Underneath Page: 31 DECEMBER 2026 (Revealed on flip!) */}
              <div className="glass-card absolute inset-0 flex flex-col overflow-hidden rounded-[28px] transition-transform duration-500 group-hover:scale-[1.015]">
                <div className="bg-gradient-to-r from-[#FF69A6] via-[#E75480] to-[#FF69A6] px-6 py-4 text-white">
                  <span className="font-sans text-xs font-semibold tracking-[0.28em]">
                    DECEMBER 2026
                  </span>
                </div>
                <div className="flex flex-1 flex-col items-center justify-center px-6 py-6">
                  <span
                    className={`font-letter text-7xl font-semibold tabular-nums leading-none text-[#E75480] transition-all duration-700 sm:text-8xl ${
                      showCelebrationText ? 'scale-110 text-glow-pink' : 'scale-100'
                    }`}
                  >
                    31
                  </span>
                  <div className="mt-3 flex items-center gap-2 text-[#B76E79]">
                    <span className="h-px w-8 bg-[#B76E79]/40" />
                    <Sparkles className="h-4 w-4 text-[#E75480]" />
                    <span className="h-px w-8 bg-[#B76E79]/40" />
                  </div>
                  <p className="mt-3 font-cursive text-3xl text-[#E75480] text-glow-pink sm:text-4xl">
                    It&apos;s Your Day, Esha
                  </p>
                  <p className="mt-1 font-sans text-xs tracking-[0.18em] text-[#8A4A62] tabular-nums">
                    31 · 12 · 2026
                  </p>
                </div>
              </div>

              {/* Top Flipping Page: 30 DECEMBER 2026 */}
              <div
                className={`calendar-leaf glass-card absolute inset-0 flex flex-col overflow-hidden rounded-[28px] transition-transform duration-300 group-hover:scale-[1.015] ${
                  isFlipping ? 'is-flipped' : ''
                }`}
              >
                <div className="bg-gradient-to-r from-[#FF85B8] via-[#FF69A6] to-[#E75480] px-6 py-4 text-white shadow-sm">
                  <span className="font-sans text-xs font-semibold tracking-[0.28em]">
                    DECEMBER 2026
                  </span>
                </div>
                <div className="flex flex-1 flex-col items-center justify-center px-6 py-6">
                  <span className="font-letter text-7xl font-semibold tabular-nums leading-none text-[#5C2238] sm:text-8xl">
                    30
                  </span>
                  <div className="mt-3 flex items-center gap-2 text-[#B76E79]">
                    <span className="h-px w-8 bg-[#B76E79]/45" />
                    <Heart className="h-4 w-4 fill-[#FF69A6] text-[#FF69A6]" />
                    <span className="h-px w-8 bg-[#B76E79]/45" />
                  </div>
                  <p className="mt-3 font-cursive text-3xl text-[#E75480] sm:text-4xl">
                    Almost Midnight
                  </p>
                  <p className="mt-1 font-sans text-xs tracking-[0.18em] text-[#8A4A62] tabular-nums">
                    30 · 12 · 2026
                  </p>
                </div>
              </div>
            </div>
          </button>

          {/* Right delicate SVG rose bouquet vignette (visible md+) */}
          <div className="hidden w-40 shrink-0 flex-col items-center md:flex lg:w-44">
            <div className="overflow-hidden rounded-full border-2 border-white/85 bg-[#FFE4EF] p-1.5 shadow-[0_18px_40px_-14px_rgba(183,110,121,0.38)]">
              <img
                src="/src/assets/images/pink_rose_bouquet_1798294859524.jpg"
                alt="Bouquet of soft blush pink garden roses"
                referrerPolicy="no-referrer"
                className="aspect-square w-full rounded-full object-cover object-center"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
            <p className="mt-3 font-letter text-xs italic text-[#8A4A62]">
              Softly blooming again
            </p>
          </div>
        </div>

        {/* Mobile compact teddy preview */}
        <div className="mt-6 flex items-center gap-3 md:hidden">
          <div className="h-12 w-12 overflow-hidden rounded-full border border-white/90 shadow-sm">
            <img
              src={TEDDY_IMG}
              alt="Teddy bear holding a pink heart"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
          <span className="font-letter text-xs italic text-[#8A4A62]">
            Tap the calendar to turn the page
          </span>
        </div>

        {/* Required subtitle */}
        <p className="mt-9 max-w-md font-letter text-base italic text-[#5C2238] sm:text-lg">
          {showCelebrationText
            ? '30-12-2026 → 31-12-2026 · Happy Birthday, Esha 💗'
            : 'Some traditions are too beautiful to break... 💗'}
        </p>

        {/* Primary button */}
        <div className="mt-7">
          <button
            type="button"
            onClick={handleOpen}
            disabled={isFlipping && !showCelebrationText}
            className="btn-romantic anim-glow-ring inline-flex min-h-[50px] cursor-pointer items-center justify-center gap-2 rounded-full px-8 py-3.5 font-sans text-sm font-medium tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E75480] disabled:opacity-80 sm:text-base"
          >
            <span>
              {showCelebrationText
                ? 'Continue to Your Surprise ♡'
                : 'Open a Little Birthday Surprise ♡'}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
};
