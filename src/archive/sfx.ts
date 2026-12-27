/**
 * Pure Web Audio API offline SFX synthesizer for Gölge Arşiv.
 * Includes typewriter clicks, paper flips, red-string snap, lock chime,
 * heartbeat thump, alarm buzz, and Morse beeps. Zero external audio files.
 */
class ArchiveSFX {
  private ctx: AudioContext | null = null;
  private noiseBuf: AudioBuffer | null = null;
  private muted = false;
  private volume = 0.6;
  private morseTimers: number[] = [];

  public unlock() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    // Create reusable short noise buffer for typewriter / paper FX
    const len = Math.floor(this.ctx.sampleRate * 0.45);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuf = buf;
  }

  public setMuted(m: boolean) {
    this.muted = m;
    if (m) this.stopMorse();
  }

  public setVolume(v: number) {
    this.volume = Math.min(1, Math.max(0, v));
  }

  private eff() {
    return this.muted ? 0 : this.volume;
  }

  public playTypeClick() {
    const v = this.eff();
    if (v <= 0 || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1450 + Math.random() * 240, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.018);
    gain.gain.setValueAtTime(0.055 * v, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.025);
  }

  public playPaperFlip() {
    const v = this.eff();
    if (v <= 0 || !this.ctx || !this.noiseBuf) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1200, now);
    filter.frequency.exponentialRampToValueAtTime(2800, now + 0.14);
    filter.Q.value = 1.4;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.065 * v, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(now);
    src.stop(now + 0.19);
  }

  public playSnapLink() {
    const v = this.eff();
    if (v <= 0 || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.09);
    gain.gain.setValueAtTime(0.08 * v, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  public playSuccess() {
    const v = this.eff();
    if (v <= 0 || !this.ctx) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      const t = now + i * 0.085;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08 * v, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  public playHeartbeat() {
    const v = this.eff();
    if (v <= 0 || !this.ctx) return;
    const now = this.ctx.currentTime;
    [0, 0.22].forEach((offset, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      const t = now + offset;
      osc.frequency.setValueAtTime(i === 0 ? 78 : 66, t);
      osc.frequency.exponentialRampToValueAtTime(34, t + 0.14);
      gain.gain.setValueAtTime((i === 0 ? 0.18 : 0.13) * v, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  }

  public playAlarm() {
    const v = this.eff();
    if (v <= 0 || !this.ctx) return;
    this.playHeartbeat();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.setValueAtTime(155, now + 0.12);
    gain.gain.setValueAtTime(0.06 * v, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  public playBeep(durationSec: number, freq = 700) {
    const v = this.eff();
    if (v <= 0 || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.1 * v, now + 0.01);
    gain.gain.setValueAtTime(0.1 * v, now + Math.max(0.02, durationSec - 0.015));
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.02);
  }

  public stopMorse() {
    this.morseTimers.forEach((id) => window.clearTimeout(id));
    this.morseTimers = [];
  }

  public playMorseCode(code: string) {
    this.unlock();
    this.stopMorse();
    const unit = 120;
    let cursor = 20;
    for (const ch of code) {
      if (ch === '.') {
        this.morseTimers.push(window.setTimeout(() => this.playBeep(unit / 1000, 720), cursor));
        cursor += unit * 2;
      } else if (ch === '-') {
        this.morseTimers.push(
          window.setTimeout(() => this.playBeep((unit * 3) / 1000, 720), cursor),
        );
        cursor += unit * 4;
      } else {
        cursor += unit * 2.5;
      }
    }
  }
}

export const archiveSfx = new ArchiveSFX();
