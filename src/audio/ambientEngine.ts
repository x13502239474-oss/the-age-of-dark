import { SoundProfile } from '../types/world';

/**
 * Original procedural dark-fantasy ambient sound synthesizer using Web Audio API.
 * Produces wind across ruins, distant cathedral drones, crackling bonfire embers,
 * icy boreal shimmer, or abyssal low rumble with zero external audio dependencies.
 * Default state is OFF; user explicitly toggles audio on.
 */
class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isEnabled = false;
  private currentProfile: SoundProfile = 'first-flame';
  private activeNodes: AudioNode[] = [];
  private crackleInterval: number | null = null;

  public getEnabled(): boolean {
    return this.isEnabled;
  }

  public getProfile(): SoundProfile {
    return this.currentProfile;
  }

  private ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private clearActiveNodes() {
    if (this.crackleInterval !== null) {
      window.clearInterval(this.crackleInterval);
      this.crackleInterval = null;
    }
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

  private createNoiseBuffer(ctx: AudioContext, seconds = 4): AudioBuffer {
    const bufferSize = ctx.sampleRate * seconds;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = data[i];
      data[i] *= 3.2;
    }
    return buffer;
  }

  private buildProfile(profile: SoundProfile) {
    if (!this.ctx || !this.masterGain) return;
    this.clearActiveNodes();

    const ctx = this.ctx;
    const bus = ctx.createGain();
    bus.gain.value = 0.7;
    bus.connect(this.masterGain);
    this.activeNodes.push(bus);

    // 1. Wind / Noise bed
    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = this.createNoiseBuffer(ctx, 5);
    noiseSource.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.value =
      profile === 'boreal-frost'
        ? 640
        : profile === 'abyss-void'
        ? 140
        : profile === 'cathedral-echo'
        ? 360
        : 260;
    windFilter.Q.value = profile === 'boreal-frost' ? 3.2 : 1.4;

    const windGain = ctx.createGain();
    windGain.gain.value = profile === 'abyss-void' ? 0.22 : 0.16;

    // LFO modulating wind sweep
    const lfo = ctx.createOscillator();
    lfo.frequency.value = profile === 'boreal-frost' ? 0.14 : 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = profile === 'boreal-frost' ? 180 : 90;
    lfo.connect(lfoGain);
    lfoGain.connect(windFilter.frequency);
    lfo.start();

    noiseSource.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(bus);
    noiseSource.start();
    this.activeNodes.push(noiseSource, windFilter, windGain, lfo, lfoGain);

    // 2. Deep medieval harmonic drone
    const freqs =
      profile === 'cathedral-echo'
        ? [73.42, 110.0, 146.83] // D2, A2, D3 solemn cathedral fifth
        : profile === 'boreal-frost'
        ? [82.41, 123.47, 196.0] // E2, B2, G3 cold minor
        : profile === 'abyss-void'
        ? [49.0, 51.91, 98.0] // G1 + dissonant abyssal rumble
        : [65.41, 98.0, 130.81]; // C2, G2, C3 ancient ash drone

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = profile === 'cathedral-echo' ? 340 : 240;

      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.11 : 0.045;

      osc.connect(filter);
      filter.connect(g);
      g.connect(bus);
      osc.start();
      this.activeNodes.push(osc, filter, g);
    });

    // 3. Subtle bonfire ember crackle for flame & ruins profiles
    if (profile === 'first-flame' || profile === 'wind-ruins') {
      this.crackleInterval = window.setInterval(() => {
        if (!this.isEnabled || !this.ctx || !this.masterGain) return;
        if (Math.random() > 0.52) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        const filt = this.ctx.createBiquadFilter();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(900 + Math.random() * 2100, now);
        filt.type = 'highpass';
        filt.frequency.value = 1400;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.exponentialRampToValueAtTime(0.025 + Math.random() * 0.025, now + 0.005);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);
        osc.connect(filt);
        filt.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.05);
      }, 280);
    }
  }

  public setEnabled(enabled: boolean) {
    this.isEnabled = enabled;
    if (enabled) {
      this.ensureContext();
      this.buildProfile(this.currentProfile);
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.linearRampToValueAtTime(0.45, this.ctx.currentTime + 1.2);
      }
    } else if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.6);
      window.setTimeout(() => {
        if (!this.isEnabled) this.clearActiveNodes();
      }, 650);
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

  /** Play a subtle metallic bonfire ignition chime when transitioning or resting at a bonfire */
  public playBonfireChime() {
    if (!this.isEnabled) return;
    this.ensureContext();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    [220, 329.63, 440].forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.055 / (i + 1), now + i * 0.08 + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 2.2);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 2.3);
    });
  }
}

export const ambientEngine = new AmbientAudioEngine();
