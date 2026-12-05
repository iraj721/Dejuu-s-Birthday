// Copyright-free Web Audio gentle chimes & optional local audio file player.
// Sound defaults strictly to OFF and never autoplays.

class AmbientSoundEngine {
  constructor() {
    this.enabled = false;
    this.ctx = null;
    this.audioEl = null;
    this.loopTimer = null;
    this.noteIndex = 0;
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playTone(freq, duration = 0.7, volume = 0.035, type = 'sine') {
    if (!this.enabled) return;
    try {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.05);
    } catch {
      // Fail silently if browser blocks audio
    }
  }

  playChime() {
    if (!this.enabled) return;
    this.playTone(587.33, 0.5, 0.03, 'triangle'); // D5
    setTimeout(() => this.playTone(880, 0.65, 0.025, 'sine'), 80); // A5
  }

  playUnlockChord() {
    if (!this.enabled) return;
    const notes = [392.0, 493.88, 587.33, 783.99];
    notes.forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.9, 0.03, 'sine'), i * 95);
    });
  }

  startAmbient(optionalMp3Path) {
    this.enabled = true;
    // Try optional user-provided MP3 first; if unavailable, gently play soft music-box notes
    if (optionalMp3Path && !this.audioEl) {
      try {
        const audio = new Audio(optionalMp3Path);
        audio.loop = true;
        audio.volume = 0.35;
        audio
          .play()
          .then(() => {
            this.audioEl = audio;
          })
          .catch(() => {
            this.startGentleSynth();
          });
        return;
      } catch {
        this.startGentleSynth();
        return;
      }
    }
    this.startGentleSynth();
  }

  startGentleSynth() {
    if (this.loopTimer) return;
    // Dreamy pentatonic D-major music box sequence
    const melody = [293.66, 369.99, 440.0, 587.33, 493.88, 440.0, 369.99, 329.63];
    this.playTone(melody[0], 1.6, 0.02, 'sine');
    this.loopTimer = window.setInterval(() => {
      if (!this.enabled) return;
      this.noteIndex = (this.noteIndex + 1) % melody.length;
      this.playTone(melody[this.noteIndex], 1.7, 0.018, 'sine');
    }, 1500);
  }

  stopAmbient() {
    this.enabled = false;
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  toggle(optionalMp3Path) {
    if (this.enabled) {
      this.stopAmbient();
      return false;
    }
    this.startAmbient(optionalMp3Path);
    return true;
  }
}

export const soundEngine = new AmbientSoundEngine();
