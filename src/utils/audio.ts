/**
 * Gentle Web Audio API music-box lullaby & soft celebratory chimes.
 * Never autoplays; strictly controlled by user gesture via toggle.
 */

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private step = 0;

  // Tender music-box melody inspired by a gentle waltz in F major
  private readonly melody: Array<{ freq: number; bass?: number; beats: number }> = [
    // Phrase 1
    { freq: 523.25, bass: 174.61, beats: 1 }, // C5 / F3
    { freq: 659.25, beats: 1 },               // E5
    { freq: 698.46, beats: 2 },               // F5
    { freq: 783.99, bass: 196.0, beats: 1 },  // G5 / G3
    { freq: 698.46, beats: 1 },               // F5
    { freq: 659.25, beats: 2 },               // E5
    // Phrase 2
    { freq: 587.33, bass: 220.0, beats: 1 },  // D5 / A3
    { freq: 659.25, beats: 1 },               // E5
    { freq: 698.46, beats: 1.5 },             // F5
    { freq: 587.33, beats: 0.5 },             // D5
    { freq: 523.25, bass: 174.61, beats: 4 }, // C5 / F3
    // Phrase 3
    { freq: 523.25, bass: 130.81, beats: 1 }, // C5 / C3
    { freq: 698.46, beats: 1 },               // F5
    { freq: 880.0, bass: 174.61, beats: 2 },  // A5 / F3
    { freq: 783.99, bass: 196.0, beats: 1 },  // G5 / G3
    { freq: 698.46, beats: 1 },               // F5
    { freq: 659.25, bass: 130.81, beats: 2 }, // E5 / C3
    // Phrase 4
    { freq: 587.33, bass: 233.08, beats: 1 }, // D5 / Bb3
    { freq: 523.25, beats: 1 },               // C5
    { freq: 587.33, bass: 196.0, beats: 1 },  // D5 / G3
    { freq: 659.25, beats: 1 },               // E5
    { freq: 698.46, bass: 174.61, beats: 4 }, // F5 / F3
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.18;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(freq: number, startTime: number, duration: number, volume: number, type: OscillatorType = 'sine') {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(volume * 0.18, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.65);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    overtone.connect(overtoneGain);
    overtoneGain.connect(gain);
    gain.connect(master);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration + 0.05);
    overtone.stop(startTime + duration + 0.05);
  }

  private scheduleNext() {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const note = this.melody[this.step % this.melody.length];
    const beatMs = 520;
    const durationSec = (note.beats * beatMs * 1.45) / 1000;
    const now = ctx.currentTime + 0.02;

    this.playTone(note.freq, now, Math.max(durationSec, 0.8), 0.36, 'sine');
    if (note.bass) {
      this.playTone(note.bass, now, Math.max(durationSec * 1.35, 1.5), 0.22, 'sine');
    }

    this.step += 1;
    this.timerId = window.setTimeout(() => this.scheduleNext(), note.beats * beatMs);
  }

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (this.isPlaying) return true;
    this.isPlaying = true;
    this.scheduleNext();
    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  public playPopChime(): void {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this.playTone(784, now, 0.25, 0.28, 'sine');
    this.playTone(1046.5, now + 0.04, 0.4, 0.22, 'triangle');
  }

  public playSparkleChord(): void {
    if (!this.isPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this.playTone(f, now + idx * 0.06, 0.9, 0.22, 'sine');
    });
  }
}

export const audioEngine = new RomanticAudioEngine();
