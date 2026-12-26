import React, { useCallback, useEffect, useRef, useState } from 'react';
import { audioEngine } from '../utils/audio';

interface BirthdayPopupProps {
  onAccept: () => void;
  onTriggerBurst: (x: number, y: number, kind: 'hearts' | 'celebration') => void;
}

const FUNNY_MESSAGES = [
  'Are you really going to say no? 🥺',
  "Wait! There's something special here!",
  "You can't escape this little surprise!",
  'Just one little YES? 🥹',
  'Come on, Esha! 💗',
];

const TEDDY_IMG = '/src/assets/images/teddy_pink_heart_1798294858772.jpg';

const RISING_BALLOONS = [
  { left: '12%', color: '#FF69A6', delay: '0ms', dur: '1600ms' },
  { left: '28%', color: '#FFC0D9', delay: '110ms', dur: '1750ms' },
  { left: '46%', color: '#E75480', delay: '60ms', dur: '1550ms' },
  { left: '64%', color: '#FF9EC7', delay: '180ms', dur: '1800ms' },
  { left: '80%', color: '#FF69A6', delay: '90ms', dur: '1650ms' },
];

export const BirthdayPopup: React.FC<BirthdayPopupProps> = ({
  onAccept,
  onTriggerBurst,
}) => {
  const [noAttempts, setNoAttempts] = useState(0);
  const [noMessage, setNoMessage] = useState<string | null>(null);
  const [noOffset, setNoOffset] = useState<{ x: number; y: number } | null>(null);
  const [shakeTick, setShakeTick] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const arenaRef = useRef<HTMLDivElement | null>(null);
  const noBtnRef = useRef<HTMLButtonElement | null>(null);

  // Reset NO button offset cleanly on viewport resize so it never hides off-screen
  useEffect(() => {
    const onResize = () => setNoOffset(null);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const escapeNoButton = useCallback(() => {
    if (accepted) return;

    const nextAttempts = noAttempts + 1;
    setNoAttempts(nextAttempts);
    setShakeTick((t) => t + 1);

    // Pick a different playful message each time
    const nextMsg =
      FUNNY_MESSAGES[Math.floor(Math.random() * FUNNY_MESSAGES.length)];
    setNoMessage((prev) =>
      prev === nextMsg
        ? FUNNY_MESSAGES[(FUNNY_MESSAGES.indexOf(nextMsg) + 1) % FUNNY_MESSAGES.length]
        : nextMsg
    );

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const btnW = noBtnRef.current?.offsetWidth ?? 120;
    const btnH = noBtnRef.current?.offsetHeight ?? 48;

    // Move within a safe viewport box (avoiding top-right audio toggle and edges)
    const padX = Math.max(16, Math.min(48, vw * 0.06));
    const padTop = 92;
    const padBottom = 36;

    const maxX = Math.max(padX + 10, vw - btnW - padX);
    const maxY = Math.max(padTop + 10, vh - btnH - padBottom);

    let nextX = padX + Math.random() * (maxX - padX);
    let nextY = padTop + Math.random() * (maxY - padTop);

    // Encourage jumping farther away from its previous position
    if (noOffset) {
      const dist = Math.hypot(nextX - noOffset.x, nextY - noOffset.y);
      if (dist < 110) {
        nextX = noOffset.x < vw / 2 ? maxX - Math.random() * 60 : padX + Math.random() * 60;
        nextY = noOffset.y < vh / 2 ? maxY - Math.random() * 60 : padTop + Math.random() * 60;
      }
    }

    setNoOffset({ x: Math.round(nextX), y: Math.round(nextY) });
  }, [accepted, noAttempts, noOffset]);

  const handleYes = () => {
    if (accepted) return;
    setAccepted(true);
    audioEngine.playSparkleChord();
    onTriggerBurst(50, 50, 'celebration');
    window.setTimeout(() => {
      onTriggerBurst(25, 45, 'hearts');
      onTriggerBurst(75, 45, 'hearts');
    }, 260);
    window.setTimeout(() => {
      onAccept();
    }, 1150);
  };

  // Progressively harder to catch, yet still visible and readable
  const noScale = Math.max(0.76, 1 - noAttempts * 0.035);
  const transitionMs = Math.max(140, 290 - noAttempts * 22);

  return (
    <section
      ref={arenaRef}
      className="anim-screen-enter relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-16 sm:px-8"
      aria-label="Birthday Question"
    >
      {/* Rising celebratory balloons when YES is clicked */}
      {accepted && (
        <div className="pointer-events-none fixed inset-0 z-30 overflow-hidden" aria-hidden="true">
          {RISING_BALLOONS.map((b, i) => (
            <div
              key={i}
              className="absolute -bottom-28"
              style={{
                left: b.left,
                animation: `floatUp ${b.dur} cubic-bezier(0.16, 1, 0.3, 1) ${b.delay} forwards`,
                ['--p-drift' as string]: `${(i - 2) * 26}px`,
                ['--p-rot' as string]: `${(i - 2) * 6}deg`,
                ['--p-opacity' as string]: 0.95,
              }}
            >
              <svg width="56" height="92" viewBox="0 0 60 100">
                <path d="M30 68 Q26 84 32 98" stroke="#B76E79" strokeWidth="1.5" fill="none" />
                <ellipse cx="30" cy="34" rx="24" ry="30" fill={b.color} />
                <ellipse cx="22" cy="22" rx="6" ry="11" fill="#FFFFFF" fillOpacity="0.35" transform="rotate(-18 22 22)" />
                <polygon points="27,63 33,63 30,68" fill={b.color} />
              </svg>
            </div>
          ))}
        </div>
      )}

      {/* Glassmorphism Popup Card */}
      <div className="glass-card relative z-20 mx-auto flex w-full max-w-lg flex-col items-center rounded-[32px] px-7 py-10 text-center sm:px-10 sm:py-12">
        {/* Cute heirloom teddy bear avatar */}
        <div className="mb-5 h-20 w-20 overflow-hidden rounded-full border-2 border-white bg-[#FFE4EF] p-1 shadow-[0_12px_28px_-10px_rgba(183,110,121,0.42)]">
          <img
            src={TEDDY_IMG}
            alt="Teddy bear holding a pink heart"
            referrerPolicy="no-referrer"
            className="h-full w-full rounded-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>

        {/* Main heading */}
        <h2
          className="font-letter text-2xl font-semibold tracking-tight text-[#5C2238] sm:text-3xl"
          style={{ textWrap: 'balance' }}
        >
          HAPPY BIRTHDAY, ESHA! 🎂💗
        </h2>

        <p className="mt-4 max-w-sm font-letter text-base leading-relaxed text-[#7A3B53] sm:text-[17px]">
          Someone has been waiting to make your birthday a little more special... 🥺
        </p>

        <p className="mt-6 font-cursive text-3xl text-[#E75480] text-glow-pink sm:text-4xl">
          Are you ready for a tiny surprise?
        </p>

        {/* Action buttons */}
        <div className="mt-8 flex min-h-[56px] w-full flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={handleYes}
            disabled={accepted}
            className="btn-romantic anim-glow-ring inline-flex min-h-[48px] min-w-[138px] cursor-pointer items-center justify-center rounded-full px-8 py-3 font-sans text-base font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E75480]"
          >
            YES 💗
          </button>

          {/* Placeholder keeps card layout steady once NO escapes to fixed position */}
          {noOffset === null && !accepted && (
            <button
              ref={noBtnRef}
              type="button"
              onMouseEnter={escapeNoButton}
              onTouchStart={(e) => {
                e.preventDefault();
                escapeNoButton();
              }}
              onClick={(e) => {
                e.preventDefault();
                escapeNoButton();
              }}
              className="inline-flex min-h-[48px] min-w-[128px] cursor-pointer items-center justify-center rounded-full border border-[#B76E79]/35 bg-white/80 px-7 py-3 font-sans text-base font-medium text-[#7A3B53] shadow-sm transition-colors hover:bg-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B76E79]"
            >
              NO 🙈
            </button>
          )}
        </div>

        {/* Playful response message */}
        <div className="mt-5 flex min-h-[28px] items-center justify-center">
          {noMessage && !accepted && (
            <p
              key={shakeTick}
              className="anim-word font-letter text-sm font-medium italic text-[#E75480] sm:text-base"
            >
              {noMessage}
            </p>
          )}
          {accepted && (
            <p className="anim-word font-letter text-sm font-medium italic text-[#E75480] sm:text-base">
              Yay! Opening your little surprise... 💗
            </p>
          )}
        </div>
      </div>

      {/* Escaping NO button floating inside safe viewport bounds */}
      {noOffset !== null && !accepted && (
        <button
          ref={noBtnRef}
          type="button"
          onMouseEnter={escapeNoButton}
          onTouchStart={(e) => {
            e.preventDefault();
            escapeNoButton();
          }}
          onClick={(e) => {
            e.preventDefault();
            escapeNoButton();
          }}
          style={{
            position: 'fixed',
            left: `${noOffset.x}px`,
            top: `${noOffset.y}px`,
            transform: `scale(${noScale})`,
            transition: `left ${transitionMs}ms cubic-bezier(0.22, 1, 0.36, 1), top ${transitionMs}ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms ease`,
          }}
          className="z-40 inline-flex min-h-[46px] min-w-[116px] cursor-pointer items-center justify-center rounded-full border border-[#B76E79]/40 bg-white/92 px-6 py-2.5 font-sans text-sm font-medium text-[#7A3B53] shadow-lg backdrop-blur-md whitespace-nowrap select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B76E79]"
        >
          <span key={shakeTick} className="anim-shake inline-block">
            NO 🙈
          </span>
        </button>
      )}
    </section>
  );
};
