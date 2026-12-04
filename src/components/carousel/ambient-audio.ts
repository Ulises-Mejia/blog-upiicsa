/**
 * Capa 2 (3.2): Motor musical Lo-Fi Chillhop procedimental en Web Audio API (sin archivos externos).
 * - Progresión cálida de piano eléctrico Rhodes (Dm9 -> G13 -> Cmaj9 -> Am9) a 74 BPM con swing suave.
 * - Base rítmica boom-bap lo-fi (bombo redondo, caja amortiguada y hi-hat sutil) + bajo cálido.
 * - Textura discreta de vinilo analógico y eco de cinta paso-bajo.
 * - Exporta energía en vivo [0..1] para acompañar suavemente el pulso de los modelos 3D en 3.3.
 */

export type AudioEnableStatus = 'playing' | 'blocked' | 'unsupported';

const BPM = 74;
const STEP_DUR = 60 / BPM / 4; // 16vo (~0.2027 s)
const SWING_OFFSET = STEP_DUR * 0.16; // swing relajado en semicorcheas pares
const SCHEDULE_AHEAD_SEC = 0.14;
const LOOKAHEAD_MS = 45;

// Progresión lo-fi de 4 compases (64 semicorcheas) en Do mayor / Re dórico
const CHORD_PROGRESSION: ReadonlyArray<{ bass: number; notes: readonly number[] }> = [
  // Compás 1: Dm9 (D2 bajo + D3 F3 A3 C4 E4)
  { bass: 73.42, notes: [146.83, 174.61, 220.0, 261.63, 329.63] },
  // Compás 2: G13 (G1 bajo + F3 A3 B3 E4)
  { bass: 49.0, notes: [174.61, 220.0, 246.94, 329.63] },
  // Compás 3: Cmaj9 (C2 bajo + E3 G3 B3 D4)
  { bass: 65.41, notes: [164.81, 196.0, 246.94, 293.66] },
  // Compás 4: Am9 (A1 bajo + E3 G3 B3 C4)
  { bass: 55.0, notes: [164.81, 196.0, 246.94, 261.63] },
];

// Frase melódica pentatónica espaciada y suave (índice de paso en el ciclo de 64 -> frecuencia Hz)
const MELODY_PLUCKS: Readonly<Record<number, number>> = {
  6: 523.25, // C5
  10: 587.33, // D5
  14: 659.25, // E5
  22: 587.33, // D5
  28: 440.0, // A4
  38: 493.88, // B4
  42: 587.33, // D5
  46: 523.25, // C5
  54: 440.0, // A4
  58: 392.0, // G4
};

export class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private mixBus: GainNode | null = null;
  private delaySend: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqBins: Uint8Array<ArrayBuffer> | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private vinylSource: AudioBufferSourceNode | null = null;
  private vinylGain: GainNode | null = null;

  private schedulerTimer: number | null = null;
  private nextStepTime = 0;
  private currentStep = 0;

  private targetVolume = 0.35;
  private active = false;
  private disposed = false;

  private createTapeCurve(): Float32Array<ArrayBuffer> {
    const samples = 256;
    const curve = new Float32Array(new ArrayBuffer(samples * 4));
    for (let i = 0; i < samples; i++) {
      const x = (i * 2) / samples - 1;
      curve[i] = Math.tanh(x * 1.45);
    }
    return curve;
  }

  private createNoiseBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 1.5);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  private createVinylBuffer(ctx: AudioContext): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * 4);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      // Hiss cálido filtrado tipo cinta + chasquidos esporádicos muy tenues
      const white = Math.random() * 2 - 1;
      last = (last + 0.03 * white) / 1.03;
      let sample = last * 0.45;
      if (Math.random() < 0.00028) {
        sample += (Math.random() * 2 - 1) * 0.55;
      }
      data[i] = sample;
    }
    return buffer;
  }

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

    // Bus maestro lo-fi: filtro cálido + saturación analógica suave
    const mixBus = ctx.createGain();
    mixBus.gain.setValueAtTime(0.95, ctx.currentTime);

    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = 'lowpass';
    warmthFilter.frequency.setValueAtTime(2150, ctx.currentTime);
    warmthFilter.Q.setValueAtTime(0.65, ctx.currentTime);

    const tapeDrive = ctx.createWaveShaper();
    tapeDrive.curve = this.createTapeCurve();
    tapeDrive.oversample = '2x';

    // Eco de cinta cálido para acordes Rhodes y notas de melodía
    const delaySend = ctx.createGain();
    delaySend.gain.setValueAtTime(0.28, ctx.currentTime);
    const delayNode = ctx.createDelay(1.0);
    delayNode.delayTime.setValueAtTime(STEP_DUR * 1.5, ctx.currentTime);
    const delayFeedback = ctx.createGain();
    delayFeedback.gain.setValueAtTime(0.32, ctx.currentTime);
    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.setValueAtTime(1150, ctx.currentTime);

    delaySend.connect(delayNode);
    delayNode.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delayNode);
    delayFilter.connect(warmthFilter);

    mixBus.connect(warmthFilter);
    warmthFilter.connect(tapeDrive);
    tapeDrive.connect(masterGain);

    // Cama sutil de vinilo analógico
    const vinylSource = ctx.createBufferSource();
    vinylSource.buffer = this.createVinylBuffer(ctx);
    vinylSource.loop = true;
    const vinylFilter = ctx.createBiquadFilter();
    vinylFilter.type = 'bandpass';
    vinylFilter.frequency.setValueAtTime(1600, ctx.currentTime);
    vinylFilter.Q.setValueAtTime(0.7, ctx.currentTime);
    const vinylGain = ctx.createGain();
    vinylGain.gain.setValueAtTime(0.055, ctx.currentTime);
    vinylSource.connect(vinylFilter);
    vinylFilter.connect(vinylGain);
    vinylGain.connect(masterGain);
    vinylSource.start();

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.82;

    masterGain.connect(analyser);
    analyser.connect(ctx.destination);

    this.ctx = ctx;
    this.masterGain = masterGain;
    this.mixBus = mixBus;
    this.delaySend = delaySend;
    this.analyser = analyser;
    this.freqBins = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    this.noiseBuffer = this.createNoiseBuffer(ctx);
    this.vinylSource = vinylSource;
    this.vinylGain = vinylGain;

    return true;
  }

  private playRhodesChord(notes: readonly number[], time: number, duration: number): void {
    if (!this.ctx || !this.mixBus || !this.delaySend) return;
    const ctx = this.ctx;

    notes.forEach((freq, idx) => {
      // Rasgueo suave estilo piano eléctrico tocado a mano
      const t = time + idx * 0.022;
      const oscMain = ctx.createOscillator();
      const oscTine = ctx.createOscillator();
      const voiceGain = ctx.createGain();
      const tineGain = ctx.createGain();
      const pan = ctx.createStereoPanner();

      const drift = (Math.random() - 0.5) * 7; // desafinación cálida de cinta (±3.5 cents)
      oscMain.type = 'sine';
      oscMain.frequency.setValueAtTime(freq, t);
      oscMain.detune.setValueAtTime(drift, t);

      oscTine.type = 'triangle';
      oscTine.frequency.setValueAtTime(freq * 2, t);
      oscTine.detune.setValueAtTime(drift * 1.4, t);

      const level = 0.145 / Math.sqrt(notes.length);
      voiceGain.gain.setValueAtTime(0.0001, t);
      voiceGain.gain.linearRampToValueAtTime(level, t + 0.024);
      voiceGain.gain.exponentialRampToValueAtTime(level * 0.42, t + duration * 0.55);
      voiceGain.gain.exponentialRampToValueAtTime(0.0001, t + duration);

      // Ataque campaneado breve característico del Rhodes
      tineGain.gain.setValueAtTime(0.0001, t);
      tineGain.gain.linearRampToValueAtTime(level * 0.24, t + 0.012);
      tineGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);

      pan.pan.setValueAtTime((idx - (notes.length - 1) / 2) * 0.16, t);

      oscMain.connect(voiceGain);
      oscTine.connect(tineGain);
      tineGain.connect(voiceGain);
      voiceGain.connect(pan);
      pan.connect(this.mixBus!);
      pan.connect(this.delaySend!);

      oscMain.start(t);
      oscTine.start(t);
      oscMain.stop(t + duration + 0.05);
      oscTine.stop(t + 0.42);
    });
  }

  private playBass(freq: number, time: number, duration: number): void {
    if (!this.ctx || !this.mixBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.24, time + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.11, time + duration * 0.65);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);

    osc.connect(gain);
    gain.connect(this.mixBus);
    osc.start(time);
    osc.stop(time + duration + 0.04);
  }

  private playPluck(freq: number, time: number): void {
    if (!this.ctx || !this.mixBus || !this.delaySend) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const pan = ctx.createStereoPanner();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, time);
    osc.detune.setValueAtTime((Math.random() - 0.5) * 6, time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.075, time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.95);

    pan.pan.setValueAtTime((Math.random() - 0.5) * 0.45, time);
    osc.connect(gain);
    gain.connect(pan);
    pan.connect(this.mixBus);
    pan.connect(this.delaySend);

    osc.start(time);
    osc.stop(time + 1.0);
  }

  private playKick(time: number, velocity = 1): void {
    if (!this.ctx || !this.mixBus) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, time);
    osc.frequency.exponentialRampToValueAtTime(46, time + 0.085);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(0.36 * velocity, time + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);

    osc.connect(gain);
    gain.connect(this.mixBus);
    osc.start(time);
    osc.stop(time + 0.27);
  }

  private playSnare(time: number): void {
    if (!this.ctx || !this.mixBus || !this.noiseBuffer) return;
    const ctx = this.ctx;
    const t = time + 0.008; // micro-retraso "laid-back" típico del lo-fi

    const noise = ctx.createBufferSource();
    noise.buffer = this.noiseBuffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1250, t);
    bp.Q.setValueAtTime(0.95, t);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, t);
    nGain.gain.linearRampToValueAtTime(0.145, t + 0.005);
    nGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);

    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(this.mixBus);
    noise.start(t);
    noise.stop(t + 0.17);

    // Cuerpo breve amaderado de la caja
    const body = ctx.createOscillator();
    const bGain = ctx.createGain();
    body.type = 'triangle';
    body.frequency.setValueAtTime(195, t);
    body.frequency.exponentialRampToValueAtTime(125, t + 0.06);
    bGain.gain.setValueAtTime(0.085, t);
    bGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.085);
    body.connect(bGain);
    bGain.connect(this.mixBus);
    body.start(t);
    body.stop(t + 0.1);
  }

  private playHat(time: number, accent: boolean): void {
    if (!this.ctx || !this.mixBus || !this.noiseBuffer) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(5400, time);

    const gain = ctx.createGain();
    const level = accent ? 0.042 : 0.022;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.linearRampToValueAtTime(level, time + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + (accent ? 0.065 : 0.038));

    src.connect(hp);
    hp.connect(gain);
    gain.connect(this.mixBus);
    src.start(time);
    src.stop(time + 0.08);
  }

  private scheduleStep(step: number, time: number): void {
    const barIdx = Math.floor(step / 16) % CHORD_PROGRESSION.length;
    const beatStep = step % 16;
    const chord = CHORD_PROGRESSION[barIdx];
    const swungTime = beatStep % 2 === 1 ? time + SWING_OFFSET : time;

    // 1. Acorde Rhodes al inicio del compás (y suave reafirmación en el paso 10 del compás 2 y 4)
    if (beatStep === 0) {
      this.playRhodesChord(chord.notes, time, STEP_DUR * 15.5);
    } else if (beatStep === 10 && (barIdx === 1 || barIdx === 3)) {
      this.playRhodesChord(chord.notes.slice(1), swungTime, STEP_DUR * 5.8);
    }

    // 2. Bajo cálido siguiendo el groove boom-bap
    if (beatStep === 0) {
      this.playBass(chord.bass, time, STEP_DUR * 6.5);
    } else if (beatStep === 10) {
      this.playBass(chord.bass, swungTime, STEP_DUR * 5.2);
    }

    // 3. Batería lo-fi suave (bombo sincopado, caja en 2 y 4, hi-hat con swing)
    if (beatStep === 0) {
      this.playKick(time, 1);
    } else if (beatStep === 7) {
      this.playKick(swungTime, 0.72);
    } else if (beatStep === 10) {
      this.playKick(time, 0.88);
    }

    if (beatStep === 4 || beatStep === 12) {
      this.playSnare(time);
    }

    if (beatStep % 2 === 0 || beatStep === 15) {
      this.playHat(swungTime, beatStep % 4 === 2);
    }

    // 4. Notas melódicas espaciadas con eco de cinta
    const melodyHz = MELODY_PLUCKS[step % 64];
    if (melodyHz) {
      this.playPluck(melodyHz, swungTime);
    }
  }

  private startScheduler(): void {
    if (this.schedulerTimer !== null || !this.ctx) return;
    this.nextStepTime = this.ctx.currentTime + 0.05;
    this.schedulerTimer = window.setInterval(() => {
      if (!this.active || !this.ctx || this.ctx.state !== 'running') return;
      while (this.nextStepTime < this.ctx.currentTime + SCHEDULE_AHEAD_SEC) {
        this.scheduleStep(this.currentStep, this.nextStepTime);
        this.nextStepTime += STEP_DUR;
        this.currentStep = (this.currentStep + 1) % 64;
      }
    }, LOOKAHEAD_MS);
  }

  private stopScheduler(): void {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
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
    this.masterGain.gain.setTargetAtTime(scaled, now, 0.25);
    this.startScheduler();
    return 'playing';
  }

  public disable(): void {
    this.active = false;
    this.stopScheduler();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.14);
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
   * Devuelve una métrica normalizada [0..1] de energía rítmica/armónica lo-fi
   * para pulsar suavemente los modelos 3D en la Capa 3 (3.3).
   */
  public getEnergy(): number {
    if (!this.isPlaying() || !this.analyser || !this.freqBins) return 0;
    this.analyser.getByteFrequencyData(this.freqBins);
    let sum = 0;
    const sampleCount = Math.min(16, this.freqBins.length);
    for (let i = 0; i < sampleCount; i++) {
      sum += this.freqBins[i];
    }
    const avg = sum / (sampleCount * 255);
    return Math.min(1, avg * 2.1);
  }

  public dispose(): void {
    this.disposed = true;
    this.active = false;
    this.stopScheduler();
    try {
      this.vinylSource?.stop();
      this.vinylSource?.disconnect();
      this.vinylGain?.disconnect();
      this.mixBus?.disconnect();
      this.delaySend?.disconnect();
      this.masterGain?.disconnect();
      this.analyser?.disconnect();
    } catch {}
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
    this.vinylSource = null;
    this.vinylGain = null;
    this.mixBus = null;
    this.delaySend = null;
    this.masterGain = null;
    this.analyser = null;
    this.freqBins = null;
    this.noiseBuffer = null;
  }

  private scaledGain(vol: number): number {
    // Techo agradable y confortable (~0.42 máximo) para acompañar el estudio sin fatiga
    return Math.max(0.0001, vol * vol * 0.42);
  }
}
