import React, { useState } from 'react';
import { audioEngine } from '../utils/audio';

interface BalloonSectionProps {
  onNext: () => void;
  onTriggerBurst: (x: number, y: number, kind: 'balloon' | 'hearts') => void;
}

const REVEALED_WORDS = ['SINCE', '2023', 'STILL', 'REMEMBERED'] as const;

const BALLOONS = [
  {
    id: 0,
    topColor: '#FFB8D6',
    bottomColor: '#FF69A6',
    highlight: '#FFF0F6',
    delay: '0s',
    dur: '3.6s',
    curve: 'M46 102 Q36 126 50 148 Q56 160 46 176',
  },
  {
    id: 1,
    topColor: '#FFD0E3',
    bottomColor: '#F06A9E',
    highlight: '#FFFFFF',
    delay: '0.55s',
    dur: '4.1s',
    curve: 'M46 102 Q58 124 44 150 Q38 164 48 176',
  },
  {
    id: 2,
    topColor: '#FF9EC7',
    bottomColor: '#E75480',
    highlight: '#FFE8F1',
    delay: '1.1s',
    dur: '3.8s',
    curve: 'M46 102 Q34 128 52 152 Q58 164 44 176',
  },
  {
    id: 3,
    topColor: '#F4A6C1',
    bottomColor: '#C95A82',
    highlight: '#FFF2F7',
    delay: '0.35s',
    dur: '4.3s',
    curve: 'M46 102 Q56 128 42 152 Q36 166 48 176',
  },
];

export const BalloonSection: React.FC<BalloonSectionProps> = ({
  onNext,
  onTriggerBurst,
}) => {
  const [poppedIds, setPoppedIds] = useState<number[]>([]);
  const [animatingIds, setAnimatingIds] = useState<number[]>([]);

  const handlePop = (id: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (poppedIds.includes(id) || animatingIds.includes(id)) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const cx = ((rect.left + rect.width / 2) / window.innerWidth) * 100;
    const cy = ((rect.top + rect.height / 2) / window.innerHeight) * 100;

    setAnimatingIds((prev) => [...prev, id]);
    audioEngine.playPopChime();
    onTriggerBurst(cx, cy, 'balloon');

    window.setTimeout(() => {
      setPoppedIds((prev) => {
        const next = prev.includes(id) ? prev : [...prev, id];
        if (next.length === BALLOONS.length) {
          audioEngine.playSparkleChord();
          onTriggerBurst(50, 48, 'hearts');
        }
        return next;
      });
    }, 180);
  };

  const poppedCount = poppedIds.length;
  const allPopped = poppedCount === BALLOONS.length;

  return (
    <section
      className="anim-screen-enter relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-16 sm:px-8"
      aria-label="Four Interactive Birthday Balloons"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col items-center text-center">
        <p className="font-letter text-sm italic text-[#8A4A62] sm:text-base">
          {allPopped
            ? 'Every single word came true'
            : `Tap each balloon to pop it (${poppedCount} of 4)`}
        </p>

        <h2
          className="mt-2 font-cursive text-5xl text-[#5C2238] text-glow-pink sm:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          Four Little Wishes
        </h2>

        {/* Sequentially revealed words row */}
        <div
          className="mt-8 flex min-h-[68px] flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:gap-x-7"
          aria-live="polite"
        >
          {REVEALED_WORDS.map((word, index) => {
            const isRevealed = poppedCount > index;
            return (
              <React.Fragment key={word}>
                <div className="flex flex-col items-center">
                  <span
                    className={`font-letter text-2xl font-semibold tracking-[0.14em] transition-all duration-500 sm:text-3xl md:text-4xl ${
                      isRevealed
                        ? 'anim-word text-[#E75480] text-glow-pink opacity-100'
                        : 'text-[#B76E79]/30 opacity-60'
                    }`}
                  >
                    {isRevealed ? word : '—'}
                  </span>
                </div>
                {index < REVEALED_WORDS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={`text-sm transition-colors duration-500 ${
                      isRevealed ? 'text-[#E75480]/70' : 'text-[#B76E79]/25'
                    }`}
                  >
                    ·
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Four interactive balloons */}
        <div className="mt-8 grid w-full max-w-xl grid-cols-2 items-center justify-items-center gap-y-4 sm:mt-10 sm:max-w-2xl sm:grid-cols-4 sm:gap-4">
          {BALLOONS.map((balloon, idx) => {
            const isPopped = poppedIds.includes(balloon.id);
            const isAnimating = animatingIds.includes(balloon.id);
            const gradId = `balloon-grad-${balloon.id}`;

            return (
              <div
                key={balloon.id}
                className="relative flex h-[176px] w-[112px] items-center justify-center sm:h-[196px]"
              >
                {!isPopped ? (
                  <button
                    type="button"
                    onClick={(e) => handlePop(balloon.id, e)}
                    aria-label={`Pop balloon ${idx + 1}`}
                    style={
                      !isAnimating
                        ? { animation: `gentleBob ${balloon.dur} ease-in-out ${balloon.delay} infinite` }
                        : undefined
                    }
                    className={`group flex cursor-pointer items-center justify-center transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E75480] ${
                      isAnimating ? 'anim-balloon-pop pointer-events-none' : ''
                    }`}
                  >
                    <svg
                      width="94"
                      height="176"
                      viewBox="0 0 92 178"
                      className="drop-shadow-[0_14px_24px_rgba(231,84,128,0.26)]"
                    >
                      <defs>
                        <radialGradient id={gradId} cx="35%" cy="28%" r="72%">
                          <stop offset="0%" stopColor={balloon.highlight} />
                          <stop offset="28%" stopColor={balloon.topColor} />
                          <stop offset="100%" stopColor={balloon.bottomColor} />
                        </radialGradient>
                      </defs>

                      {/* Delicate string */}
                      <path
                        d={balloon.curve}
                        stroke="#B76E79"
                        strokeWidth="1.5"
                        strokeOpacity="0.6"
                        fill="none"
                        strokeLinecap="round"
                      />

                      {/* Knot */}
                      <path
                        d="M42 98 L50 98 L47 104 L45 104 Z"
                        fill={balloon.bottomColor}
                      />

                      {/* Balloon body */}
                      <path
                        d="M46 10 C70 10 84 30 84 54 C84 78 65 95 46 98 C27 95 8 78 8 54 C8 30 22 10 46 10 Z"
                        fill={`url(#${gradId})`}
                      />

                      {/* Soft specular gleam */}
                      <ellipse
                        cx="30"
                        cy="36"
                        rx="9"
                        ry="16"
                        transform="rotate(-22 30 36)"
                        fill="#FFFFFF"
                        fillOpacity="0.42"
                      />
                      <circle cx="24" cy="56" r="3.5" fill="#FFFFFF" fillOpacity="0.35" />

                      {/* Tiny subtle heart emblem */}
                      <path
                        d="M46 61.5l-.85-.77C42.1 58.02 40 56.12 40 53.8c0-1.9 1.48-3.35 3.35-3.35 1.04 0 2.04.48 2.65 1.24.61-.76 1.61-1.24 2.65-1.24 1.87 0 3.35 1.45 3.35 3.35 0 2.32-2.1 4.22-5.15 6.93l-.85.77z"
                        fill="#FFFFFF"
                        fillOpacity="0.58"
                      />
                    </svg>
                  </button>
                ) : (
                  <div className="anim-word flex flex-col items-center justify-center">
                    <svg width="28" height="28" viewBox="0 0 24 24" className="text-[#FF69A6] opacity-85">
                      <path
                        d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                        fill="currentColor"
                      />
                    </svg>
                    <span className="mt-1 font-letter text-xs italic text-[#8A4A62]">
                      Popped
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Final reveal after all four balloons are popped */}
        <div
          className={`mt-8 flex flex-col items-center transition-all duration-700 ${
            allPopped
              ? 'translate-y-0 opacity-100'
              : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          <p
            className="max-w-xl font-letter text-lg font-medium leading-relaxed text-[#5C2238] sm:text-xl"
            style={{ textWrap: 'balance' }}
          >
            Since 2023, this little birthday tradition has never been forgotten. 💗
          </p>
          <p className="mt-2.5 max-w-md font-letter text-sm italic text-[#8A4A62] sm:text-base">
            Some traditions are special simply because they come from the heart.
          </p>

          <button
            type="button"
            onClick={() => {
              audioEngine.playSparkleChord();
              onNext();
            }}
            className="btn-romantic anim-glow-ring mt-8 inline-flex min-h-[50px] cursor-pointer items-center justify-center rounded-full px-8 py-3.5 font-sans text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E75480] sm:text-base"
          >
            ONE LAST LITTLE SURPRISE ♡
          </button>
        </div>
      </div>
    </section>
  );
};
