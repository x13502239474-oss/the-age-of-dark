import { SoundProfile } from '../types/world';

/**
 * Cinematic Dark-Fantasy Procedural Soundtrack Engine (Web Audio API).
 * Features:
 * - Stereo algorithmic cathedral convolution reverb (4.2s lush stone decay)
 * - Soft felt-piano / harp melancholic motifs in minor keys (zero harsh sawtooth)
 * - Warm sub-octave cello/organ breath pad (pure low-passed sine harmonics)
 * - Subtle natural filtered-noise wind & soft fireplace ember pops
 * Default state is OFF; user explicitly toggles audio on.
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private dryBus: GainNode | null = null;
  private wetBus: GainNode | null = null;

  private isEnabled = false;
  private currentProfile: SoundProfile = 'first-flame';
  private activeNodes: AudioNode[] = [];
  private timers: number[] = [];
  private stepIndex = 0;

  public getEnabled(): boolean {
    return this.isEnabled;
  }

  public getProfile(): SoundProfile {
    return this.currentProfile;
  }

  /** Generate a warm, dark stereo cathedral impulse response */
  private createCathedralImpulse(ctx: AudioContext, duration = 4.2, decay = 2.8): AudioBuffer {
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay);
        const white = Math.random() * 2 - 1;
        // Gentle one-pole low-pass to make the stone reverb warm, never metallic
        lp = lp * 0.72 + white * 0.28;
        data[i] = lp * env;
      }
    }
    return impulse;
  }

  /** Soft brown-ish noise buffer for distant wind */
  private createWindBuffer(ctx: AudioContext, seconds = 6): AudioBuffer {
    const size = ctx.sampleRate * seconds;
    const buf = ctx.createBuffer(1, size, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < size; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.015 * white) / 1.015;
      data[i] = last * 2.4;
    }
    return buf;
  }

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);

      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = this.createCathedralImpulse(this.ctx, 4.2, 2.7);

      this.dryBus = this.ctx.createGain();
      this.dryBus.gain.value = 0.48;
      this.dryBus.connect(this.masterGain);

      this.wetBus = this.ctx.createGain();
      this.wetBus.gain.value = 0.72;
      this.wetBus.connect(this.reverbNode);
      this.reverbNode.connect(this.masterGain);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private clearActiveNodes() {
    this.timers.forEach((id) => window.clearInterval(id));
    this.timers = [];
    this.activeNodes.forEach((node) => {
      try {
        if ('stop' in node && typeof (node as OscillatorNode).stop === 'function') {
          (node as OscillatorNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already stopped nodes
      }
    });
    this.activeNodes = [];
  }

  /**
   * Play a warm, melancholic felt-piano note (pure fundamental + soft 2nd/3rd harmonics)
   * routed through a warm low-pass filter into both dry & lush cathedral reverb buses.
   */
  private playFeltPianoNote(freq: number, velocity = 0.14, duration = 4.6, crystalline = false) {
    if (!this.ctx || !this.dryBus || !this.wetBus) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const noteGain = ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(velocity, now + 0.035);
    noteGain.gain.exponentialRampToValueAtTime(velocity * 0.42, now + 0.55);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    const toneFilter = ctx.createBiquadFilter();
    toneFilter.type = 'lowpass';
    toneFilter.frequency.setValueAtTime(crystalline ? 2400 : 1250, now);
    toneFilter.frequency.exponentialRampToValueAtTime(crystalline ? 850 : 420, now + duration * 0.85);

    const harmonics: [number, number][] = crystalline
      ? [
          [1, 1.0],
          [2, 0.34],
          [3, 0.12],
        ]
      : [
          [1, 1.0],
          [2, 0.24],
          [3, 0.06],
        ];

    harmonics.forEach(([mult, weight]) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq * mult, now);

      const hGain = ctx.createGain();
      hGain.gain.value = weight;

      osc.connect(hGain);
      hGain.connect(toneFilter);
      osc.start(now);
      osc.stop(now + duration + 0.15);
    });

    toneFilter.connect(noteGain);
    noteGain.connect(this.dryBus);
    noteGain.connect(this.wetBus);
  }

  /** Subtle natural wooden ember pop using a tiny filtered noise burst (never an oscillator) */
  private playSoftEmberPop() {
    if (!this.ctx || !this.dryBus) return;
    const ctx = this.ctx;
    const len = Math.floor(ctx.sampleRate * 0.018);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
    }

    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filt = ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = 1100 + Math.random() * 900;
    filt.Q.value = 1.6;

    const g = ctx.createGain();
    g.gain.value = 0.03 + Math.random() * 0.03;

    src.connect(filt);
    filt.connect(g);
    g.connect(this.dryBus);
    src.start();
  }

  private buildProfile(profile: SoundProfile) {
    if (!this.ctx || !this.dryBus || !this.wetBus) return;
    this.clearActiveNodes();

    const ctx = this.ctx;

    // 1. Ultra-soft distant wind bed (low-passed warm brown noise)
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = this.createWindBuffer(ctx, 6);
    windSrc.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = profile === 'boreal-frost' ? 320 : 185;

    const windGain = ctx.createGain();
    windGain.gain.value = 0.055;

    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(this.dryBus);
    windSrc.start();
    this.activeNodes.push(windSrc, windFilter, windGain);

    // 2. Warm sub-octave cello/organ breath pad (pure sines, deeply low-passed)
    const padFreqs: Record<SoundProfile, number[]> = {
      'first-flame': [110.0, 164.81], // A2, E3
      'wind-ruins': [110.0, 164.81], // A2, E3
      'cathedral-echo': [73.42, 110.0, 146.83], // D2, A2, D3
      'boreal-frost': [82.41, 123.47, 164.81], // E2, B2, E3
      'abyss-void': [65.41, 98.0, 130.81], // C2, G2, C3
    };

    const padBus = ctx.createGain();
    padBus.gain.value = 0.05;

    // Slow breathing swell on the pad (12-second cycle)
    const breathLfo = ctx.createOscillator();
    breathLfo.frequency.value = 0.08;
    const breathDepth = ctx.createGain();
    breathDepth.gain.value = 0.018;
    breathLfo.connect(breathDepth);
    breathDepth.connect(padBus.gain);
    breathLfo.start();
    this.activeNodes.push(breathLfo, breathDepth);

    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 260;

    padFreqs[profile].forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.65 : 0.35;
      osc.connect(g);
      g.connect(padFilter);
      osc.start();
      this.activeNodes.push(osc, g);
    });

    padFilter.connect(padBus);
    padBus.connect(this.wetBus);
    this.activeNodes.push(padFilter, padBus);

    // 3. Melancholic Dark-Fantasy Felt Piano Motif (slow, tragic, spacious)
    // Frequencies in Hz for carefully voiced minor-key motifs
    const motifs: Record<SoundProfile, { notes: (number | null)[]; bass: number[]; intervalMs: number; crystal: boolean }> = {
      // A Minor — lonely, tragic bonfire piano (A3, E4, C4, B3, G3, A3...)
      'first-flame': {
        notes: [329.63, 261.63, 220.0, null, 293.66, 246.94, 196.0, null, 329.63, 392.0, 329.63, 246.94, 220.0, null],
        bass: [110.0, 110.0, 98.0, 87.31],
        intervalMs: 1650,
        crystal: false,
      },
      'wind-ruins': {
        notes: [220.0, 329.63, 293.66, 261.63, null, 246.94, 196.0, 220.0, null],
        bass: [110.0, 87.31, 98.0, 110.0],
        intervalMs: 1850,
        crystal: false,
      },
      // D Minor — solemn Anor Londo cathedral elegy
      'cathedral-echo': {
        notes: [293.66, 349.23, 440.0, null, 392.0, 349.23, 329.63, null, 293.66, 261.63, 220.0, null],
        bass: [146.83, 116.54, 130.81, 110.0],
        intervalMs: 1900,
        crystal: false,
      },
      // E Minor — delicate crystalline Irithyll / Darkmoon winter piano
      'boreal-frost': {
        notes: [329.63, 493.88, 392.0, 369.99, null, 329.63, 293.66, 246.94, null, 493.88, 440.0, 392.0, null],
        bass: [164.81, 130.81, 146.83, 123.47],
        intervalMs: 1750,
        crystal: true,
      },
      // C Minor — deep spacious Abyss / Cosmology meditation
      'abyss-void': {
        notes: [261.63, 311.13, 392.0, null, 349.23, 311.13, 293.66, null, 261.63, 196.0, null],
        bass: [130.81, 103.83, 116.54, 98.0],
        intervalMs: 2200,
        crystal: false,
      },
    };

    const motif = motifs[profile];
    this.stepIndex = 0;

    // Play an immediate gentle opening chord so turning on audio feels instantly musical
    this.playFeltPianoNote(motif.bass[0], 0.1, 5.5, false);
    if (motif.notes[0]) {
      this.playFeltPianoNote(motif.notes[0], 0.11, 4.8, motif.crystal);
    }
    this.stepIndex = 1;

    const melodyTimer = window.setInterval(() => {
      if (!this.isEnabled) return;
      const note = motif.notes[this.stepIndex % motif.notes.length];
      if (note) {
        const vel = 0.085 + Math.random() * 0.035;
        this.playFeltPianoNote(note, vel, 4.8, motif.crystal);
      }
      // Every 4 steps, strike a soft low bass piano root
      if (this.stepIndex % 4 === 0) {
        const bassNote = motif.bass[Math.floor(this.stepIndex / 4) % motif.bass.length];
        this.playFeltPianoNote(bassNote, 0.095, 6.2, false);
      }
      this.stepIndex += 1;
    }, motif.intervalMs);
    this.timers.push(melodyTimer);

    // 4. Gentle natural fireplace ember pops on bonfire profiles
    if (profile === 'first-flame' || profile === 'wind-ruins') {
      const emberTimer = window.setInterval(() => {
        if (!this.isEnabled) return;
        if (Math.random() < 0.35) {
          this.playSoftEmberPop();
        }
      }, 650);
      this.timers.push(emberTimer);
    }
  }

  public setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    if (enabled) {
      this.ensureContext();
      this.buildProfile(this.currentProfile);
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.linearRampToValueAtTime(0.65, this.ctx.currentTime + 1.4);
      }
    } else if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.7);
      window.setTimeout(() => {
        if (!this.isEnabled) this.clearActiveNodes();
      }, 750);
    }
  }

  public setProfile(profile: SoundProfile) {
    if (this.currentProfile === profile && this.activeNodes.length > 0) return;
    this.currentProfile = profile;
    if (this.isEnabled) {
      this.ensureContext();
      this.buildProfile(profile);
    }
  }

  /** Warm cathedral harp-piano chord chime when lighting a bonfire or travelling */
  public playBonfireChime() {
    if (!this.isEnabled) return;
    this.ensureContext();
    const chord = [220.0, 329.63, 440.0]; // A3, E4, A4 open fifth
    chord.forEach((freq, i) => {
      window.setTimeout(() => {
        if (this.isEnabled) {
          this.playFeltPianoNote(freq, 0.095 / (i * 0.3 + 1), 4.2, true);
        }
      }, i * 110);
    });
  }
}

export const ambientEngine = new AmbientAudioEngine();
