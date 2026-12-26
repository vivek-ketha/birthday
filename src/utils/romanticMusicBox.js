/**
 * Polyphonic warm romantic celesta & piano music-box synthesizer.
 * Plays soft bass harmony + delicate bell-like arpeggio melody with zero external files required.
 */
class RomanticMusicBox {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.timerId = null;
    this.stepIndex = 0;

    // Dreamy romantic chord progression (Fmaj7 -> Em7 -> Dm7 -> Cmaj9 -> Bbmaj7 -> Am7 -> Gm7 -> C9)
    this.progression = [
      { bass: 174.61, notes: [523.25, 659.25, 880.0, 1046.5] },  // Fmaj7
      { bass: 164.81, notes: [493.88, 659.25, 783.99, 987.77] }, // Em7
      { bass: 146.83, notes: [440.0, 523.25, 659.25, 880.0] },   // Dm9
      { bass: 130.81, notes: [392.0, 523.25, 659.25, 783.99] },  // Cmaj7
      { bass: 116.54, notes: [440.0, 587.33, 698.46, 880.0] },   // Bbmaj7
      { bass: 110.0, notes: [392.0, 523.25, 659.25, 783.99] },   // Am7
      { bass: 196.0, notes: [440.0, 587.33, 698.46, 987.77] },   // Gm9
      { bass: 130.81, notes: [440.0, 523.25, 659.25, 783.99] },  // C13
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.85, this.ctx.currentTime);
        this.masterGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, duration = 2.5, volume = 0.05, withShimmer = true) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.06);

    if (withShimmer) {
      const overtone = this.ctx.createOscillator();
      const overGain = this.ctx.createGain();
      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, now);

      overGain.gain.setValueAtTime(0.0001, now);
      overGain.gain.exponentialRampToValueAtTime(volume * 0.2, now + 0.02);
      overGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.5);

      overtone.connect(overGain);
      overGain.connect(this.masterGain);
      overtone.start(now);
      overtone.stop(now + duration * 0.55);
    }
  }

  playSparkleChord() {
    this.ensureContext();
    if (!this.ctx) return;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, idx) => {
      window.setTimeout(() => {
        this.playTone(f, 1.9, 0.036, true);
      }, idx * 75);
    });
  }

  start() {
    if (this.isPlaying) return;
    this.ensureContext();
    if (!this.ctx) return;

    this.isPlaying = true;
    const tick = () => {
      if (!this.isPlaying) return;
      const barIndex = Math.floor(this.stepIndex / 4) % this.progression.length;
      const beatIndex = this.stepIndex % 4;
      const bar = this.progression[barIndex];

      // Warm sustained bass root on beat 0
      if (beatIndex === 0) {
        this.playTone(bar.bass, 3.2, 0.042, false);
      }
      this.playTone(bar.notes[beatIndex], 2.4, 0.048, true);

      this.stepIndex += 1;
      const pause = beatIndex === 3 ? 720 : 470;
      this.timerId = window.setTimeout(tick, pause);
    };
    tick();
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }
}

export const musicBox = new RomanticMusicBox();
