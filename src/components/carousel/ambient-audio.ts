/**
 * Capa 2 (3.2): Motor de atmósfera sonora procedimental en Web Audio API.
 * Genera un paisaje armónico suave y sobrio sin descargas externas,
 * con fades sin clics, control de volumen, detección de autoplay y energía en vivo
 * para retroalimentar sutilmente la escena 3D de la Capa 3 (3.3).
 */

export type AudioEnableStatus = 'playing' | 'blocked' | 'unsupported';

interface VoiceNodes {
  osc: OscillatorNode;
  gain: GainNode;
  pan: StereoPannerNode;
}

export class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqBins: Uint8Array<ArrayBuffer> | null = null;
  private voices: VoiceNodes[] = [];
  private targetVolume = 0.35;
  private active = false;
  private disposed = false;

  private ensureGraph(): boolean {
    if (this.disposed) return false;
    if (this.ctx) return true;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    const ctx = new AudioCtx();
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(480, ctx.currentTime);
    filter.Q.setValueAtTime(0.85, ctx.currentTime);

    // Modulación respiratoria lenta del filtro paso-bajo (0.065 Hz ≈ 15 s por ciclo)
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.065, ctx.currentTime);
    lfoGain.gain.setValueAtTime(135, ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfo.start();

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.85;

    filter.connect(masterGain);
    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    // Acorde suspendido cálido (Cadd9 / quinta abierta) en frecuencias graves-medias suaves
    const voiceSpecs: Array<{
      freq: number;
      type: OscillatorType;
      level: number;
      pan: number;
      detune: number;
    }> = [
      { freq: 65.41, type: 'sine', level: 0.34, pan: 0, detune: 0 }, // C2 base
      { freq: 130.81, type: 'triangle', level: 0.14, pan: -0.22, detune: -4 }, // C3 calidez
      { freq: 196.0, type: 'sine', level: 0.16, pan: 0.24, detune: 3 }, // G3 quinta
      { freq: 246.94, type: 'sine', level: 0.08, pan: -0.35, detune: 5 }, // B3 séptima suave
      { freq: 293.66, type: 'sine', level: 0.09, pan: 0.35, detune: -5 }, // D4 novena aérea
    ];

    const voices: VoiceNodes[] = voiceSpecs.map((spec) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const pan = ctx.createStereoPanner();

      osc.type = spec.type;
      osc.frequency.setValueAtTime(spec.freq, ctx.currentTime);
      osc.detune.setValueAtTime(spec.detune, ctx.currentTime);
      gain.gain.setValueAtTime(spec.level, ctx.currentTime);
      pan.pan.setValueAtTime(spec.pan, ctx.currentTime);

      osc.connect(gain);
      gain.connect(pan);
      pan.connect(filter);
      osc.start();

      return { osc, gain, pan };
    });

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.filter = filter;
    this.lfo = lfo;
    this.lfoGain = lfoGain;
    this.analyser = analyser;
    this.freqBins = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    this.voices = voices;

    return true;
  }

  public async enable(volume?: number): Promise<AudioEnableStatus> {
    if (typeof volume === 'number') {
      this.targetVolume = Math.max(0, Math.min(1, volume));
    }

    if (!this.ensureGraph() || !this.ctx || !this.masterGain) {
      return 'unsupported';
    }

    try {
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
    } catch {
      return 'blocked';
    }

    if (this.ctx.state !== 'running') {
      return 'blocked';
    }

    this.active = true;
    const now = this.ctx.currentTime;
    const scaled = this.scaledGain(this.targetVolume);
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(scaled, now, 0.35);
    return 'playing';
  }

  public disable(): void {
    this.active = false;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.16);
  }

  public setVolume(volume: number): void {
    this.targetVolume = Math.max(0, Math.min(1, volume));
    if (!this.active || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(this.scaledGain(this.targetVolume), now, 0.08);
  }

  public isPlaying(): boolean {
    return this.active && this.ctx?.state === 'running';
  }

  /**
   * Devuelve una métrica normalizada [0..1] del nivel sonoro actual
   * para modular suavemente los anillos orbitales en la Capa 3 (3.3).
   */
  public getEnergy(): number {
    if (!this.isPlaying() || !this.analyser || !this.freqBins) return 0;
    this.analyser.getByteFrequencyData(this.freqBins);
    let sum = 0;
    const sampleCount = Math.min(20, this.freqBins.length);
    for (let i = 0; i < sampleCount; i++) {
      sum += this.freqBins[i];
    }
    const avg = sum / (sampleCount * 255);
    return Math.min(1, avg * 2.4);
  }

  public dispose(): void {
    this.disposed = true;
    this.active = false;
    for (const v of this.voices) {
      try {
        v.osc.stop();
        v.osc.disconnect();
        v.gain.disconnect();
        v.pan.disconnect();
      } catch {}
    }
    this.voices = [];
    try {
      this.lfo?.stop();
      this.lfo?.disconnect();
      this.lfoGain?.disconnect();
      this.filter?.disconnect();
      this.masterGain?.disconnect();
      this.analyser?.disconnect();
    } catch {}
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.masterGain = null;
    this.filter = null;
    this.lfo = null;
    this.lfoGain = null;
    this.analyser = null;
    this.freqBins = null;
  }

  private scaledGain(vol: number): number {
    // Mantiene el techo discreto y confortable (~0.24 máximo) para acompañar la lectura
    return Math.max(0.0001, vol * vol * 0.24);
  }
}
