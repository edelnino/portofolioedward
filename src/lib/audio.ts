class DungeonAudio {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private lastPlayed = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock() {
    this.ensureContext();
  }

  public setEnabled(val: boolean) {
    this.enabled = val;
  }

  private canPlay(minGapMs = 25): boolean {
    if (!this.enabled) return false;
    const ctx = this.ensureContext();
    if (!ctx) return false;
    const now = performance.now();
    if (now - this.lastPlayed < minGapMs) return false;
    this.lastPlayed = now;
    return true;
  }

  private playFilteredTone(
    freqStart: number,
    freqEnd: number,
    type: OscillatorType,
    duration: number,
    volume: number,
    cutoffHz = 1400,
    delaySec = 0
  ) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delaySec;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, freqEnd),
        now + duration
      );
    }

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(cutoffHz, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + Math.min(0.008, duration * 0.2));
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  public playBlip(
    freq = 440,
    type: OscillatorType = "triangle",
    duration = 0.045,
    volume = 0.045
  ) {
    if (!this.canPlay(20)) return;
    try {
      const safeType: OscillatorType =
        type === "square" || type === "sawtooth" ? "triangle" : type;
      this.playFilteredTone(freq, freq * 0.72, safeType, duration, volume, 1200);
    } catch {}
  }

  /** Obsidian stone / brass latch click */
  public playSelect() {
    if (!this.canPlay(22)) return;
    try {
      this.playFilteredTone(210, 92, "triangle", 0.045, 0.06, 950);
      this.playFilteredTone(480, 320, "sine", 0.028, 0.025, 1600);
    } catch {}
  }

  /** Torch / arcane rune switch */
  public playToggle(isOn?: boolean) {
    if (!this.canPlay(30)) return;
    try {
      if (isOn) {
        this.playFilteredTone(293.66, 440, "sine", 0.085, 0.055, 1500);
        this.playFilteredTone(146.83, 220, "triangle", 0.085, 0.03, 900);
      } else {
        this.playFilteredTone(392.0, 220, "triangle", 0.08, 0.045, 1100);
      }
    } catch {}
  }

  /** Dungeon seal awakened (D minor-9th arpeggio) */
  public playPowerUp() {
    if (!this.enabled || !this.ensureContext()) return;
    try {
      const notes = [293.66, 349.23, 440.0, 659.25];
      notes.forEach((freq, idx) => {
        this.playFilteredTone(freq, freq, "sine", 0.14, 0.05, 1800, idx * 0.055);
        this.playFilteredTone(freq * 0.5, freq * 0.5, "triangle", 0.12, 0.025, 900, idx * 0.055);
      });
    } catch {}
  }

  /** Chamber dimmed */
  public playPowerDown() {
    if (!this.enabled || !this.ensureContext()) return;
    try {
      const notes = [440.0, 349.23, 293.66];
      notes.forEach((freq, idx) => {
        this.playFilteredTone(freq, freq * 0.96, "triangle", 0.09, 0.04, 1000, idx * 0.05);
      });
    } catch {}
  }

  /** Arcane familiar chime */
  public playBotChirp() {
    if (!this.enabled || !this.ensureContext()) return;
    try {
      const notes = [587.33, 880.0, 1174.66];
      notes.forEach((freq, idx) => {
        this.playFilteredTone(freq, freq, "sine", 0.08, 0.035, 2000, idx * 0.045);
      });
    } catch {}
  }

  /** Relic / Gold Seal chime (D Dorian triad) */
  public playCoin() {
    if (!this.canPlay(35)) return;
    try {
      const notes = [587.33, 698.46, 880.0];
      notes.forEach((freq, idx) => {
        this.playFilteredTone(freq, freq, "sine", 0.24, 0.055, 2200, idx * 0.065);
        this.playFilteredTone(freq * 0.5, freq * 0.5, "triangle", 0.2, 0.022, 1000, idx * 0.065);
      });
    } catch {}
  }

  /** Metallic brass / arcane link shimmer */
  public playLaser() {
    if (!this.canPlay(30)) return;
    try {
      this.playFilteredTone(330, 520, "triangle", 0.065, 0.04, 1500);
      this.playFilteredTone(660, 440, "sine", 0.075, 0.03, 1800, 0.015);
    } catch {}
  }

  /** Quill / carved stone keystroke */
  public playKeypress() {
    if (!this.canPlay(15)) return;
    try {
      const freq = 240 + Math.random() * 80;
      this.playFilteredTone(freq, freq * 0.45, "triangle", 0.024, 0.03, 900);
    } catch {}
  }

  /** Sanctuary portal ascend */
  public playWarp() {
    if (!this.canPlay(45)) return;
    try {
      this.playFilteredTone(146.83, 293.66, "sine", 0.22, 0.06, 1400);
      this.playFilteredTone(220.0, 440.0, "triangle", 0.2, 0.03, 1200, 0.02);
    } catch {}
  }
}

export const dungeonSound = new DungeonAudio();
export const retroSound = dungeonSound;
