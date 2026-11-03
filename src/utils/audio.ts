// Retro 8-bit / music box synthesized audio and background music player

export const BG_MUSIC_SRC = '/assets/aistudio/Bertha_Tillman_-_Oh_My_Angel__mp3.pm__8a8a9a5f.aac';

class ScrapbookAudio {
  private ctx: AudioContext | null = null;
  public isMuted: boolean = false;
  private bgAudio: HTMLAudioElement | null = null;
  public isBgMusicPlaying: boolean = false;
  private listeners: Set<(playing: boolean) => void> = new Set();

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        this.bgAudio = new Audio(BG_MUSIC_SRC);
        this.bgAudio.loop = true;
        this.bgAudio.volume = 0.65;
        this.bgAudio.preload = 'auto';

        this.bgAudio.addEventListener('play', () => {
          this.isBgMusicPlaying = true;
          this.notifyListeners();
        });

        this.bgAudio.addEventListener('pause', () => {
          this.isBgMusicPlaying = false;
          this.notifyListeners();
        });

        this.bgAudio.addEventListener('ended', () => {
          this.isBgMusicPlaying = false;
          this.notifyListeners();
        });
      } catch {
        // audio element not supported
      }
    }
  }

  public subscribe(cb: (playing: boolean) => void) {
    this.listeners.add(cb);
    return () => {
      this.listeners.delete(cb);
    };
  }

  private notifyListeners() {
    this.listeners.forEach((cb) => cb(this.isBgMusicPlaying));
  }

  public async startBgMusic() {
    if (!this.bgAudio) return;
    try {
      this.bgAudio.muted = this.isMuted;
      await this.bgAudio.play();
      this.isBgMusicPlaying = true;
      this.notifyListeners();
    } catch {
      // autoplay policy might block until user gesture
    }
  }

  public pauseBgMusic() {
    if (!this.bgAudio) return;
    this.bgAudio.pause();
    this.isBgMusicPlaying = false;
    this.notifyListeners();
  }

  public toggleBgMusic() {
    if (!this.bgAudio) return;
    if (this.isBgMusicPlaying) {
      this.pauseBgMusic();
    } else {
      this.startBgMusic();
    }
  }

  public toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.bgAudio) {
      this.bgAudio.muted = this.isMuted;
    }
    return this.isMuted;
  }

  public setVolume(vol: number) {
    if (this.bgAudio) {
      this.bgAudio.volume = Math.max(0, Math.min(1, vol));
    }
  }

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  // Play a soft paper flutter / envelope rustle
  public playOpenLetter() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      // Gentle chime notes: C5, E5, G5, B5, C6
      const notes = [523.25, 659.25, 783.99, 987.77, 1046.50];
      notes.forEach((freq, idx) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0, now + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.12, now + idx * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.4);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.45);
      });
    } catch {
      // Audio not permitted without interaction
    }
  }

  // Soft vintage camera shutter click
  public playCameraClick() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.05);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.06);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.07);
    } catch {
      // ignore
    }
  }

  // Soft celebratory birthday chime
  public playCelebrationChime() {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      // "Happy Birthday" opening motif: G4, G4, A4, G4, C5, B4
      const notes = [
        { f: 392.0, d: 0.18, t: 0 },
        { f: 392.0, d: 0.18, t: 0.22 },
        { f: 440.0, d: 0.35, t: 0.44 },
        { f: 392.0, d: 0.35, t: 0.85 },
        { f: 523.25, d: 0.38, t: 1.25 },
        { f: 493.88, d: 0.65, t: 1.68 },
      ];

      notes.forEach(({ f, d, t }) => {
        const osc = this.ctx!.createOscillator();
        const gain = this.ctx!.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + t);

        gain.gain.setValueAtTime(0, now + t);
        gain.gain.linearRampToValueAtTime(0.1, now + t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + t + d);

        osc.connect(gain);
        gain.connect(this.ctx!.destination);

        osc.start(now + t);
        osc.stop(now + t + d + 0.05);
      });
    } catch {
      // ignore
    }
  }
}

export const soundFx = new ScrapbookAudio();
