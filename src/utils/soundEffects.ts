// Web Audio API Synthesizer for gentle birthday chimes, cake sounds, and music box

class SoundEffectsController {
  private ctx: AudioContext | null = null;
  private musicBoxInterval: number | null = null;
  private isMusicPlaying: boolean = false;

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Play a soft celesta/harp chime note
  playChime(freq: number, duration: number = 1.2, gainLevel: number = 0.15, type: OscillatorType = 'sine') {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(gainLevel, ctx.currentTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Audio fallback
    }
  }

  // Magical sparkling chord when opening surprise or celebrating
  playMagicalSurprise() {
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51]; // C5, E5, G5, B5, C6, E6
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        this.playChime(freq, 1.8, 0.12, 'sine');
      }, idx * 110);
    });
  }

  // Gentle ribbon untying whoosh and chime
  playRibbonUntie() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(640, ctx.currentTime + 0.4);

      gain.gain.setValueAtTime(0.01, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.5);
    } catch {
      // audio fallback
    }

    setTimeout(() => {
      this.playChime(880, 1.2, 0.1, 'sine');
      this.playChime(1174.66, 1.4, 0.08, 'sine');
    }, 200);
  }

  // Gentle blowing sound + magical chime flourish for candle blow
  playCandleBlow() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      const bufferSize = ctx.sampleRate * 0.4;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0.0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 3.5;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(120, ctx.currentTime + 0.35);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.08, ctx.currentTime);
      noiseGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.38);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(ctx.destination);

      noise.start(ctx.currentTime);
    } catch {
      // Audio fallback
    }

    // Followed by shimmering chime
    setTimeout(() => {
      const melody = [659.25, 783.99, 987.77, 1318.51, 1567.98];
      melody.forEach((freq, idx) => {
        setTimeout(() => {
          this.playChime(freq, 2.0, 0.1, 'triangle');
        }, idx * 100);
      });
    }, 200);
  }

  // Cake cutting sound effect (crisp, delicate slicing shimmer)
  playKnifeCut() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      // Soft metallic glide tone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3);

      gain.gain.setValueAtTime(0, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    } catch {
      // Audio fallback
    }

    // Gentle sponge slice cut texture
    setTimeout(() => {
      this.playChime(587.33, 0.8, 0.06, 'triangle');
    }, 150);
  }

  // Plate serving sound effect: delicate ceramic clink and harp flourish
  playPlateServe() {
    const ctx = this.getContext();
    if (!ctx) return;

    try {
      // Ceramic clink
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(2637, ctx.currentTime); // High porcelain chime

      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.4);
    } catch {
      // Audio fallback
    }

    // Celebration harp arpeggio
    setTimeout(() => {
      [783.99, 987.77, 1174.66, 1567.98].forEach((f, idx) => {
        setTimeout(() => this.playChime(f, 1.2, 0.08, 'sine'), idx * 80);
      });
    }, 120);
  }

  // Envelope letter unfold chime
  playLetterUnfold() {
    const notes = [440, 554.37, 659.25, 880];
    notes.forEach((f, i) => {
      setTimeout(() => this.playChime(f, 1.0, 0.08, 'sine'), i * 80);
    });
  }

  // Wish card draw chime
  playWishDraw() {
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((f, i) => {
      setTimeout(() => this.playChime(f, 1.4, 0.1, 'sine'), i * 90);
    });
  }

  // Toggle ambient gentle music box
  toggleMusicBox(onStateChange?: (playing: boolean) => void) {
    if (this.isMusicPlaying) {
      this.stopMusicBox();
      if (onStateChange) onStateChange(false);
      return false;
    } else {
      this.startMusicBox();
      if (onStateChange) onStateChange(true);
      return true;
    }
  }

  startMusicBox() {
    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;
    const ctx = this.getContext();
    if (!ctx) return;

    const melody = [
      523.25, 659.25, 783.99, 1046.5, 783.99, 659.25,
      587.33, 698.46, 880.0, 1046.5, 880.0, 698.46,
      493.88, 587.33, 783.99, 987.77, 783.99, 587.33,
      523.25, 659.25, 783.99, 1046.5, 1318.51, 1046.5,
    ];

    let noteIndex = 0;
    this.musicBoxInterval = window.setInterval(() => {
      if (!this.isMusicPlaying) return;
      const freq = melody[noteIndex % melody.length];
      this.playChime(freq, 0.9, 0.045, 'triangle');
      noteIndex++;
    }, 450);
  }

  stopMusicBox() {
    this.isMusicPlaying = false;
    if (this.musicBoxInterval !== null) {
      clearInterval(this.musicBoxInterval);
      this.musicBoxInterval = null;
    }
  }

  isPlaying(): boolean {
    return this.isMusicPlaying;
  }
}

export const sounds = new SoundEffectsController();
