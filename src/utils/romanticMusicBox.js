/**
 * Gentle, dreamy Web Audio music-box lullaby so the site has soft romantic
 * background music out of the box even without an external MP3 file.
 */
class RomanticMusicBox {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timerId = null;
    this.stepIndex = 0;

    // Warm F-major / D-minor romantic arpeggio melody (frequencies in Hz)
    this.notes = [
      523.25, 659.25, 783.99, 1046.5, // C5 E5 G5 C6
      493.88, 659.25, 783.99, 987.77, // B4 E5 G5 B5
      440.0, 523.25, 659.25, 880.0,   // A4 C5 E5 A5
      392.0, 523.25, 659.25, 783.99,  // G4 C5 E5 G5
      349.23, 440.0, 523.25, 698.46,  // F4 A4 C5 F5
      329.63, 392.0, 523.25, 659.25,  // E4 G4 C5 E5
      293.66, 440.0, 587.33, 698.46,  // D4 A4 D5 F5
      392.0, 493.88, 587.33, 783.99,  // G4 B4 D5 G5
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playChime(freq, duration = 2.2) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const oscMain = this.ctx.createOscillator();
    const oscOvertone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const overtoneGain = this.ctx.createGain();

    oscMain.type = 'sine';
    oscMain.frequency.setValueAtTime(freq, now);

    // Delicate bell harmonic one octave above
    oscOvertone.type = 'triangle';
    oscOvertone.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    overtoneGain.gain.setValueAtTime(0.0001, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.012, now + 0.02);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.55);

    oscMain.connect(gain);
    gain.connect(this.ctx.destination);

    oscOvertone.connect(overtoneGain);
    overtoneGain.connect(this.ctx.destination);

    oscMain.start(now);
    oscOvertone.start(now);
    oscMain.stop(now + duration + 0.05);
    oscOvertone.stop(now + duration + 0.05);
  }

  start() {
    if (this.isPlaying) return;
    this.ensureContext();
    if (!this.ctx) return;

    this.isPlaying = true;
    const tick = () => {
      if (!this.isPlaying) return;
      const freq = this.notes[this.stepIndex % this.notes.length];
      this.playChime(freq);
      this.stepIndex += 1;
      const pause = this.stepIndex % 4 === 0 ? 760 : 480;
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
