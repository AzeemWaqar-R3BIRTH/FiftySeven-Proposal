// 1-sample silent PCM WAV data URI for synchronous iOS/iPadOS/Android gesture audio unlock
const SILENT_WAV_DATA_URI =
  'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

// Lush Rhodes / Kalimba pentatonic & major9 voicings (Hz) for the 8 growth services
const SERVICE_CHORD_VOICINGS: number[][] = [
  [261.63, 329.63, 392.0, 493.88, 587.33], // 01 Cmaj9
  [293.66, 349.23, 440.0, 523.25, 659.25], // 02 Dm9
  [329.63, 392.0, 493.88, 587.33, 739.99], // 03 Em9
  [349.23, 440.0, 523.25, 659.25, 783.99], // 04 Fmaj9
  [392.0, 493.88, 587.33, 698.46, 880.0], // 05 G9
  [220.0, 261.63, 329.63, 392.0, 493.88], // 06 Am9
  [246.94, 293.66, 369.99, 440.0, 587.33], // 07 Bm7(11)
  [261.63, 392.0, 493.88, 587.33, 783.99], // 08 Cmaj13 open
];

// Subtle 4-chord ambient pad progression
const AMBIENT_PAD_CHORDS: number[][] = [
  [130.81, 196.0, 246.94, 293.66],
  [110.0, 164.81, 220.0, 261.63],
  [174.61, 220.0, 261.63, 329.63],
  [146.83, 220.0, 261.63, 329.63],
];

class ProceduralAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filterNode: BiquadFilterNode | null = null;
  private delaySend: DelayNode | null = null;
  private padTimerId: number | null = null;
  private padChordIdx = 0;
  private enabled = false;

  private configureAudioSession() {
    if (typeof navigator !== 'undefined' && 'audioSession' in navigator) {
      try {
        (navigator as unknown as { audioSession: { type: string } }).audioSession.type = 'playback';
      } catch {
        // Ignore browsers that expose read-only audioSession
      }
    }
  }

  private unlockSilentWav() {
    if (typeof window === 'undefined' || typeof Audio === 'undefined') return;
    try {
      const a = new Audio(SILENT_WAV_DATA_URI);
      a.volume = 0.01;
      const p = a.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // Safe no-op if browser blocks autoplay
        });
      }
    } catch {
      // Safe no-op
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.knee.value = 18;
      compressor.ratio.value = 3.5;
      compressor.attack.value = 0.01;
      compressor.release.value = 0.25;

      const warmthFilter = this.ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.value = 2100;
      warmthFilter.Q.value = 0.7;

      const master = this.ctx.createGain();
      master.gain.value = 0.42;

      // Warm room delay return
      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.28;
      const delayFeedback = this.ctx.createGain();
      delayFeedback.gain.value = 0.24;
      const delayTone = this.ctx.createBiquadFilter();
      delayTone.type = 'lowpass';
      delayTone.frequency.value = 1200;
      const delayReturn = this.ctx.createGain();
      delayReturn.gain.value = 0.26;

      delay.connect(delayTone);
      delayTone.connect(delayFeedback);
      delayFeedback.connect(delay);
      delayTone.connect(delayReturn);
      delayReturn.connect(warmthFilter);

      warmthFilter.connect(compressor);
      compressor.connect(master);
      master.connect(this.ctx.destination);

      this.filterNode = warmthFilter;
      this.masterGain = master;
      this.delaySend = delay;
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public unlockAndSetEnabled(nextEnabled: boolean) {
    this.enabled = nextEnabled;
    if (nextEnabled) {
      this.configureAudioSession();
      this.unlockSilentWav();
      const ctx = this.ensureContext();
      if (ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(0.42, ctx.currentTime, 0.08);
      }
      this.startAmbientPad();
    } else {
      this.stopAmbientPad();
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.08);
      }
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  private playVoice(
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    type: OscillatorType = 'triangle',
    detuneCents = 0,
  ) {
    if (!this.ctx || !this.filterNode) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    osc.detune.setValueAtTime(detuneCents, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peakGain, startTime + 0.035);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(env);
    env.connect(this.filterNode);
    if (this.delaySend) {
      env.connect(this.delaySend);
    }

    osc.start(startTime);
    osc.stop(startTime + duration + 0.05);
  }

  public playServiceChord(serviceIndex: number) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = SERVICE_CHORD_VOICINGS[serviceIndex % SERVICE_CHORD_VOICINGS.length];
    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      this.playVoice(freq, now + i * 0.055, 1.35, 0.075, i % 2 === 0 ? 'sine' : 'triangle', (i - 2) * 3);
    });
  }

  public playDivePortalCue() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Tactile brass clasp click-chime
    this.playVoice(523.25, now, 0.35, 0.11, 'triangle', 0);
    this.playVoice(783.99, now + 0.07, 0.45, 0.09, 'sine', 4);

    // Ascending couture bloom arpeggio matching 2.45s dive
    const cascade = [261.63, 329.63, 392.0, 493.88, 587.33, 659.25, 783.99, 1046.5];
    cascade.forEach((freq, idx) => {
      this.playVoice(freq, now + 0.35 + idx * 0.16, 1.65, 0.08, 'sine', (idx % 3) * 3);
    });
  }

  public playUiSelectTick() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.playVoice(587.33, ctx.currentTime, 0.22, 0.05, 'sine', 0);
  }

  private startAmbientPad() {
    if (typeof window === 'undefined' || this.padTimerId !== null) return;
    const triggerChord = () => {
      if (!this.enabled || !this.ctx || !this.filterNode) return;
      const chord = AMBIENT_PAD_CHORDS[this.padChordIdx % AMBIENT_PAD_CHORDS.length];
      this.padChordIdx += 1;
      const now = this.ctx.currentTime;
      chord.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const env = this.ctx!.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.detune.setValueAtTime((idx - 1.5) * 5, now);

        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.022, now + 1.1);
        env.gain.linearRampToValueAtTime(0.016, now + 2.8);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 4.4);

        osc.connect(env);
        env.connect(this.filterNode!);
        osc.start(now);
        osc.stop(now + 4.5);
      });
    };

    triggerChord();
    this.padTimerId = window.setInterval(triggerChord, 4200);
  }

  public stopAmbientPad() {
    if (this.padTimerId !== null && typeof window !== 'undefined') {
      window.clearInterval(this.padTimerId);
      this.padTimerId = null;
    }
  }
}

export const audioEngine = new ProceduralAudioEngine();
