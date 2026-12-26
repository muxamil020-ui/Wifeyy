import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Heart, RotateCcw } from 'lucide-react';
import { audioEngine } from '../utils/audio';

interface FinalLetterAndLegacyProps {
  onReplay: () => void;
  onTriggerBurst: (x: number, y: number, kind: 'hearts' | 'celebration') => void;
}

type ParagraphStyle = 'greeting' | 'body' | 'highlight' | 'final';

interface LetterParagraph {
  text: string;
  style: ParagraphStyle;
}

const LETTER_PARAGRAPHS: LetterParagraph[] = [
  { text: 'Happy Birthday, Esha! 💗', style: 'greeting' },
  {
    text: 'Another year, another birthday, and another chance to wish you before the day gets away.',
    style: 'body',
  },
  {
    text: "Since 2023, I've quietly carried on this little tradition of being among the first to wish you. And somehow, it has become something I genuinely look forward to every year.",
    style: 'body',
  },
  {
    text: 'Maybe not every feeling needs to be expressed in words, and maybe some stories are better left as beautiful little secrets. But one thing I never wanted to change was remembering your special day.',
    style: 'body',
  },
  {
    text: 'I hope today brings you countless reasons to smile, beautiful surprises, endless happiness, good health, and success in everything you dream of achieving.',
    style: 'body',
  },
  {
    text: 'May this new chapter of your life be filled with peaceful moments, unforgettable memories, exciting opportunities, and people who genuinely make you happy.',
    style: 'body',
  },
  {
    text: 'Keep smiling, keep shining, and never stop being the wonderful person you are.',
    style: 'body',
  },
  {
    text: "And if there's one little tradition I hope continues, it's this one:",
    style: 'body',
  },
  {
    text: 'Since 2023, I have remembered. And here I am again. 💗',
    style: 'highlight',
  },
  {
    text: 'Happy Birthday once again, Esha! 🎂🌷',
    style: 'final',
  },
  {
    text: 'From someone who quietly wishes you the best, every single year. ❤️',
    style: 'final',
  },
];

const TIMELINE_ITEMS = [
  {
    year: '2023',
    caption: 'The beginning of a little tradition.',
    note: 'First wish',
  },
  {
    year: '2024',
    caption: 'Another year, another birthday remembered.',
    note: 'Kept quietly',
  },
  {
    year: '2025',
    caption: 'Some traditions quietly become special.',
    note: 'Unchanged',
  },
  {
    year: '2026',
    caption: 'And here I am again, wishing you before the year ends. 💗',
    note: 'Still here',
  },
];

const CAKE_IMG = '/src/assets/images/romantic_birthday_cake_1798294859229.jpg';
const TEDDY_IMG = '/src/assets/images/teddy_pink_heart_1798294858772.jpg';
const ROSES_IMG = '/src/assets/images/pink_rose_bouquet_1798294859524.jpg';

const FINAL_FLOATING_HEARTS = [
  { left: '8%', delay: '0s', dur: '6.5s', size: 12 },
  { left: '24%', delay: '1.6s', dur: '7.2s', size: 10 },
  { left: '46%', delay: '0.8s', dur: '6.8s', size: 14 },
  { left: '72%', delay: '2.1s', dur: '7.6s', size: 11 },
  { left: '88%', delay: '1.1s', dur: '6.4s', size: 13 },
];

export const FinalLetterAndLegacy: React.FC<FinalLetterAndLegacyProps> = ({
  onReplay,
  onTriggerBurst,
}) => {
  const flatWords = useMemo(() => {
    const words: Array<{ pIndex: number; wIndex: number; text: string; isLastInPara: boolean }> = [];
    LETTER_PARAGRAPHS.forEach((para, pIndex) => {
      const split = para.text.split(' ');
      split.forEach((w, wIndex) => {
        words.push({
          pIndex,
          wIndex,
          text: w,
          isLastInPara: wIndex === split.length - 1,
        });
      });
    });
    return words;
  }, []);

  const totalWords = flatWords.length;
  const [visibleCount, setVisibleCount] = useState(0);
  const [revealedCards, setRevealedCards] = useState(0);
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const burstFiredRef = useRef(false);

  const isTypingDone = visibleCount >= totalWords;

  // Natural word-by-word typing rhythm
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisibleCount(totalWords);
      return;
    }

    if (visibleCount >= totalWords) {
      if (!burstFiredRef.current) {
        burstFiredRef.current = true;
        audioEngine.playSparkleChord();
        onTriggerBurst(50, 58, 'hearts');
      }
      return;
    }

    const currentWord = flatWords[visibleCount];
    let delay = 105; // gentle natural writing cadence
    if (visibleCount === 0) {
      delay = 420;
    } else if (currentWord?.isLastInPara) {
      delay = 520;
    } else if (/[.!?]$/.test(currentWord?.text ?? '')) {
      delay = 310;
    } else if (/[,;:]$/.test(currentWord?.text ?? '')) {
      delay = 210;
    } else if (LETTER_PARAGRAPHS[currentWord.pIndex]?.style === 'final') {
      delay = 145;
    }

    const timer = window.setTimeout(() => {
      setVisibleCount((c) => Math.min(totalWords, c + 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [visibleCount, totalWords, flatWords, onTriggerBurst]);

  // Trigger timeline card reveal sequentially once visible or letter finishes
  useEffect(() => {
    if (!isTypingDone && revealedCards === 0) return;

    if (revealedCards >= TIMELINE_ITEMS.length) return;
    const timer = window.setTimeout(() => {
      setRevealedCards((c) => Math.min(TIMELINE_ITEMS.length, c + 1));
    }, revealedCards === 0 ? 350 : 280);

    return () => window.clearTimeout(timer);
  }, [isTypingDone, revealedCards]);

  // Also reveal timeline cards cleanly if user scrolls down early
  useEffect(() => {
    const node = timelineRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setRevealedCards((c) => (c === 0 ? 1 : c));
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  // Build slice of words visible per paragraph
  const paragraphSlices = useMemo(() => {
    const map: string[][] = LETTER_PARAGRAPHS.map(() => []);
    for (let i = 0; i < Math.min(visibleCount, totalWords); i++) {
      const entry = flatWords[i];
      map[entry.pIndex].push(entry.text);
    }
    return map;
  }, [visibleCount, totalWords, flatWords]);

  return (
    <div className="anim-screen-enter relative z-10 w-full px-4 pb-20 pt-20 sm:px-8 sm:pt-24">
      {/* Header Celebration Showcase: Teddy + Cake + Roses */}
      <section className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        <p className="font-letter text-sm italic text-[#8A4A62] sm:text-base">
          31 December 2026 · A Letter from the Heart
        </p>

        <h1
          className="mt-2 font-cursive text-5xl leading-tight text-[#5C2238] text-glow-pink sm:text-6xl md:text-7xl"
          style={{ textWrap: 'balance' }}
        >
          Happy Birthday, Esha
        </h1>

        {/* Keepsake Trio: Teddy Bear, Birthday Cake with animated candle halos, Pink Roses */}
        <div className="mt-10 grid w-full max-w-2xl grid-cols-3 items-end gap-3 sm:gap-6">
          {/* Teddy Bear */}
          <div className="flex flex-col items-center">
            <div className="w-full overflow-hidden rounded-2xl border-2 border-white/90 bg-[#FFE4EF] p-1 shadow-[0_18px_40px_-14px_rgba(183,110,121,0.34)]">
              <img
                src={TEDDY_IMG}
                alt="Cute cream teddy bear holding a pink velvet heart"
                referrerPolicy="no-referrer"
                className="aspect-square w-full rounded-xl object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          </div>

          {/* Centerpiece Birthday Cake with soft glowing candle halos */}
          <div className="relative flex flex-col items-center -mt-4 sm:-mt-6">
            <div className="relative w-full overflow-hidden rounded-[24px] border-2 border-white bg-[#FFE4EF] p-1.5 shadow-[0_24px_52px_-16px_rgba(231,84,128,0.42)]">
              <div className="relative overflow-hidden rounded-[18px]">
                <img
                  src={CAKE_IMG}
                  alt="Pastel pink buttercream birthday cake with rose petals and lit candles"
                  referrerPolicy="no-referrer"
                  className="aspect-square w-full object-cover"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = 'none';
                  }}
                />
                {/* Subtle animated warm glow halos over the 3 lit taper candles */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-[14%] flex justify-center gap-[9%]"
                >
                  {[0, 1, 2].map((candle) => (
                    <span
                      key={candle}
                      className="anim-candle-halo h-6 w-6 rounded-full blur-md sm:h-9 sm:w-9"
                      style={{
                        background:
                          'radial-gradient(circle, rgba(255,232,165,0.92) 0%, rgba(255,180,105,0.45) 55%, transparent 80%)',
                        animationDelay: `${candle * 0.4}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <p className="mt-2.5 font-cursive text-xl text-[#E75480] sm:text-2xl">
              Make a wish
            </p>
          </div>

          {/* Pink Rose Bouquet */}
          <div className="flex flex-col items-center">
            <div className="w-full overflow-hidden rounded-2xl border-2 border-white/90 bg-[#FFE4EF] p-1 shadow-[0_18px_40px_-14px_rgba(183,110,121,0.34)]">
              <img
                src={ROSES_IMG}
                alt="Bouquet of soft blush pink garden roses wrapped in silk ribbon"
                referrerPolicy="no-referrer"
                className="aspect-square w-full rounded-xl object-cover"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Digital Birthday Letter with word-by-word animation */}
      <section className="mx-auto mt-14 w-full max-w-2xl" aria-label="Birthday Letter">
        <div className="glass-letter relative overflow-hidden rounded-[32px] px-6 py-10 sm:px-12 sm:py-14">
          {/* Delicate rose-gold corner flourishes */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-4 h-7 w-7 rounded-tl-xl border-t border-l border-[#B76E79]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 right-4 h-7 w-7 rounded-tr-xl border-t border-r border-[#B76E79]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 h-7 w-7 rounded-bl-xl border-b border-l border-[#B76E79]/45"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 h-7 w-7 rounded-br-xl border-b border-r border-[#B76E79]/45"
          />

          {/* Subtle read-at-own-pace helper */}
          {!isTypingDone && visibleCount > 6 && (
            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={() => setVisibleCount(totalWords)}
                className="cursor-pointer font-sans text-xs font-medium text-[#8A4A62] underline decoration-[#B76E79]/40 underline-offset-4 transition-colors hover:text-[#E75480] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E75480]"
              >
                Read full letter
              </button>
            </div>
          )}

          {/* Letter body */}
          <div className="space-y-5 text-left" aria-live="polite">
            {LETTER_PARAGRAPHS.map((para, pIndex) => {
              const words = paragraphSlices[pIndex];
              if (words.length === 0) return null;

              const isFinalBlock = para.style === 'final';
              const isGreeting = para.style === 'greeting';
              const isHighlight = para.style === 'highlight';

              if (isGreeting) {
                return (
                  <p
                    key={pIndex}
                    className="mb-6 font-cursive text-4xl leading-snug text-[#E75480] text-glow-pink sm:text-5xl"
                  >
                    {words.map((w, wi) => (
                      <span key={wi} className="anim-word mr-[0.26em]">
                        {w}
                      </span>
                    ))}
                  </p>
                );
              }

              if (isHighlight) {
                return (
                  <p
                    key={pIndex}
                    className="my-7 rounded-2xl bg-[#FFE4EF]/65 px-5 py-4 text-center font-letter text-lg font-semibold leading-relaxed text-[#5C2238] sm:text-xl"
                  >
                    {words.map((w, wi) => (
                      <span key={wi} className="anim-word mr-[0.26em]">
                        {w}
                      </span>
                    ))}
                  </p>
                );
              }

              if (isFinalBlock) {
                return (
                  <div
                    key={pIndex}
                    className={`relative text-center ${
                      pIndex === LETTER_PARAGRAPHS.length - 2 ? 'pt-5' : 'pt-1'
                    }`}
                  >
                    {/* Rising heart particles gently around the final two lines */}
                    {isTypingDone && pIndex === LETTER_PARAGRAPHS.length - 1 && (
                      <div
                        className="pointer-events-none absolute -inset-x-4 -inset-y-8 overflow-hidden"
                        aria-hidden="true"
                      >
                        {FINAL_FLOATING_HEARTS.map((fh, idx) => (
                          <svg
                            key={idx}
                            width={fh.size}
                            height={fh.size}
                            viewBox="0 0 24 24"
                            className="absolute bottom-0 text-[#FF69A6]"
                            style={
                              {
                                left: fh.left,
                                '--p-drift': `${(idx - 2) * 14}px`,
                                '--p-rot': `${(idx - 2) * 12}deg`,
                                '--p-opacity': 0.55,
                                animation: `floatUp ${fh.dur} ease-out ${fh.delay} infinite`,
                              } as React.CSSProperties
                            }
                          >
                            <path
                              d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                              fill="currentColor"
                            />
                          </svg>
                        ))}
                      </div>
                    )}

                    <p
                      className={`font-cursive leading-snug text-[#E75480] text-glow-pink ${
                        pIndex === LETTER_PARAGRAPHS.length - 2
                          ? 'text-3xl sm:text-4xl'
                          : 'text-2xl sm:text-3xl'
                      }`}
                    >
                      {words.map((w, wi) => (
                        <span key={wi} className="anim-word mr-[0.26em]">
                          {w}
                        </span>
                      ))}
                    </p>
                  </div>
                );
              }

              return (
                <p
                  key={pIndex}
                  className="font-letter text-[16.5px] leading-[1.82] text-[#5C2238] sm:text-[17.5px]"
                >
                  {words.map((w, wi) => (
                    <span key={wi} className="anim-word mr-[0.26em]">
                      {w}
                    </span>
                  ))}
                </p>
              );
            })}

            {/* Soft blinking caret while writing */}
            {!isTypingDone && (
              <span
                aria-hidden="true"
                className="inline-block h-5 w-0.5 animate-pulse bg-[#E75480] align-middle"
              />
            )}
          </div>

          {/* Luminous glowing heart emblem below the final two lines */}
          {isTypingDone && (
            <div className="anim-word mt-9 flex flex-col items-center justify-center">
              <div className="flex items-center gap-3 text-[#B76E79]/60">
                <span className="h-px w-12 bg-[#B76E79]/35" />
                <Heart className="anim-heart-glow h-7 w-7 fill-[#E75480] text-[#E75480]" />
                <span className="h-px w-12 bg-[#B76E79]/35" />
              </div>
              <button
                type="button"
                onClick={() => {
                  setVisibleCount(0);
                  burstFiredRef.current = false;
                }}
                className="mt-4 cursor-pointer font-sans text-xs font-medium text-[#8A4A62] underline decoration-[#B76E79]/35 underline-offset-4 transition-colors hover:text-[#E75480]"
              >
                Watch the letter write again
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Section 5: Special Legacy Timeline – Since 2023 */}
      <section
        ref={timelineRef}
        className="mx-auto mt-24 w-full max-w-4xl text-center"
        aria-label="Timeline Since 2023"
      >
        <p className="font-sans text-xs font-medium tracking-[0.2em] text-[#B76E79] uppercase">
          2023 — 2026
        </p>

        <h2
          className="mx-auto mt-3 max-w-2xl font-letter text-2xl font-semibold leading-snug text-[#5C2238] sm:text-3xl md:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          A Little Tradition, A Few Years, One Constant Thought 💗
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TIMELINE_ITEMS.map((item, idx) => {
            const isShown = revealedCards > idx;
            const isCurrent = item.year === '2026';

            return (
              <article
                key={item.year}
                className={`glass-card flex flex-col items-center justify-between rounded-[24px] px-6 py-8 text-center transition-all duration-700 ${
                  isCurrent ? 'ring-1 ring-[#E75480]/35' : ''
                } ${
                  isShown
                    ? 'anim-card-reveal opacity-100'
                    : 'translate-y-4 opacity-0'
                }`}
              >
                <span className="font-sans text-xs text-[#8A4A62]">
                  {item.note}
                </span>

                <h3
                  className={`mt-2 font-letter text-4xl font-semibold tabular-nums ${
                    isCurrent ? 'text-[#E75480] text-glow-pink' : 'text-[#5C2238]'
                  }`}
                >
                  {item.year}
                </h3>

                <div className="my-4 h-px w-10 bg-[#B76E79]/35" aria-hidden="true" />

                <p className="font-letter text-sm leading-relaxed text-[#6E344B] sm:text-[15px]">
                  {item.caption}
                </p>
              </article>
            );
          })}
        </div>

        {/* Final reflective quotes */}
        <div className="mx-auto mt-16 max-w-2xl px-2">
          <blockquote
            className="font-letter text-lg italic leading-relaxed text-[#5C2238] sm:text-xl"
            style={{ textWrap: 'balance' }}
          >
            &ldquo;Not every story needs a name. Not every feeling needs an explanation. Some beautiful things simply continue.&rdquo;
          </blockquote>
          <p className="mt-4 font-letter text-sm text-[#8A4A62] sm:text-base">
            Years may change, calendars may turn, but some little traditions are worth keeping.
          </p>
        </div>
      </section>

      {/* Section 6: Replay Experience & Footer */}
      <footer className="mx-auto mt-20 flex w-full max-w-xl flex-col items-center text-center">
        <button
          type="button"
          onClick={() => {
            audioEngine.playSparkleChord();
            onReplay();
          }}
          className="btn-romantic anim-glow-ring inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-8 py-3.5 font-sans text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E75480] sm:text-base"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>RELIVE THIS LITTLE SURPRISE ♡</span>
        </button>

        <p className="mt-10 font-letter text-sm italic text-[#8A4A62]">
          Made with a little extra love 💗
        </p>
      </footer>
    </div>
  );
};
