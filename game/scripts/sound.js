// KEDAI HUJAN — small WebAudio synth. No audio files, no licensed music:
// rain is filtered noise, the radio is a few soft notes, clicks are blips.
export class SoundBank {
  constructor() {
    this.context = null;
    this.rainGain = null;
    this.enabled = false;
  }

  ensureContext() {
    if (!this.context) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) return null;
      this.context = new AudioContext();
    }
    if (this.context.state === 'suspended') void this.context.resume();
    return this.context;
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (enabled) {
      this.ensureContext();
      this.startRain();
    } else {
      this.stopRain();
    }
  }

  startRain() {
    const ctx = this.ensureContext();
    if (!ctx || this.rainGain) return;
    const length = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900;
    this.rainGain = ctx.createGain();
    this.rainGain.gain.value = 0.035;
    source.connect(filter).connect(this.rainGain).connect(ctx.destination);
    source.start();
    this.rainSource = source;
  }

  stopRain() {
    if (this.rainSource) {
      try { this.rainSource.stop(); } catch { /* already stopped */ }
      this.rainSource = null;
      this.rainGain = null;
    }
  }

  note(frequency, startAt, duration) {
    const ctx = this.context;
    if (!ctx) return;
    const oscillator = ctx.createOscillator();
    oscillator.type = 'sine';
    oscillator.frequency.value = frequency;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + startAt);
    gain.gain.exponentialRampToValueAtTime(0.12, ctx.currentTime + startAt + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startAt + duration);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(ctx.currentTime + startAt);
    oscillator.stop(ctx.currentTime + startAt + duration);
  }

  playChime() {
    if (!this.enabled || !this.ensureContext()) return;
    this.note(523.25, 0, 0.5);
    this.note(783.99, 0.12, 0.6);
  }

  // The old song: a short warm phrase Darman hums along to.
  playJingle() {
    if (!this.enabled || !this.ensureContext()) return;
    const phrase = [392.0, 440.0, 523.25, 440.0, 392.0, 329.63];
    phrase.forEach((frequency, index) => this.note(frequency, index * 0.28, 0.55));
  }

  playServed() {
    if (!this.enabled || !this.ensureContext()) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) =>
      this.note(frequency, index * 0.16, 0.7));
  }
}
