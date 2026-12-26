/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { AmbientLayer } from './components/AmbientLayer';
import { BurstOverlay, BurstRequest } from './components/BurstOverlay';
import { OpeningCountdown } from './components/OpeningCountdown';
import { BirthdayPopup } from './components/BirthdayPopup';
import { BalloonSection } from './components/BalloonSection';
import { FinalLetterAndLegacy } from './components/FinalLetterAndLegacy';
import { audioEngine } from './utils/audio';

type Stage = 'countdown' | 'popup' | 'balloons' | 'letter';

export function App() {
  const [stage, setStage] = useState<Stage>('countdown');
  const [sessionKey, setSessionKey] = useState(0);
  const [isMusicOn, setIsMusicOn] = useState(false);
  const [burst, setBurst] = useState<BurstRequest | null>(null);
  const burstCounterRef = useRef(0);

  const triggerBurst = useCallback(
    (x: number, y: number, kind: BurstRequest['kind']) => {
      burstCounterRef.current += 1;
      setBurst({ id: burstCounterRef.current, x, y, kind });
    },
    []
  );

  const toggleMusic = () => {
    if (isMusicOn) {
      audioEngine.stop();
      setIsMusicOn(false);
    } else {
      const started = audioEngine.start();
      setIsMusicOn(started);
      if (started) {
        audioEngine.playSparkleChord();
      }
    }
  };

  const handleStageChange = (next: Stage) => {
    setStage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplay = () => {
    setBurst(null);
    setSessionKey((k) => k + 1);
    setStage('countdown');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="relative min-h-[100dvh] w-full overflow-x-hidden">
      {/* Persistent dreamy pastel backdrop, petals, hearts, stars & butterflies */}
      <AmbientLayer intensity={stage === 'letter' ? 'celebration' : 'soft'} />

      {/* Celebratory bursts for flip, YES, balloons & letter finale */}
      <BurstOverlay burst={burst} />

      {/* Subtle floating music control — user-initiated only, never autoplays */}
      <div className="fixed top-4 right-4 z-40 sm:top-6 sm:right-6">
        <button
          type="button"
          onClick={toggleMusic}
          aria-pressed={isMusicOn}
          aria-label={isMusicOn ? 'Mute background music' : 'Play background music'}
          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-white/85 bg-white/65 px-4 py-2 font-sans text-xs font-medium text-[#5C2238] shadow-[0_8px_22px_-8px_rgba(183,110,121,0.32)] backdrop-blur-md transition-all hover:bg-white/85 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E75480]"
        >
          {isMusicOn ? (
            <>
              <Volume2 className="h-4 w-4 text-[#E75480]" aria-hidden="true" />
              <span>Music On</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 text-[#8A4A62]" aria-hidden="true" />
              <span>Music Off</span>
            </>
          )}
        </button>
      </div>

      {/* Stage screens */}
      <div key={sessionKey} className="relative z-10">
        {stage === 'countdown' && (
          <OpeningCountdown
            onComplete={() => handleStageChange('popup')}
            onTriggerBurst={triggerBurst}
          />
        )}

        {stage === 'popup' && (
          <BirthdayPopup
            onAccept={() => handleStageChange('balloons')}
            onTriggerBurst={triggerBurst}
          />
        )}

        {stage === 'balloons' && (
          <BalloonSection
            onNext={() => handleStageChange('letter')}
            onTriggerBurst={triggerBurst}
          />
        )}

        {stage === 'letter' && (
          <FinalLetterAndLegacy
            onReplay={handleReplay}
            onTriggerBurst={triggerBurst}
          />
        )}
      </div>
    </main>
  );
}

export default App;
