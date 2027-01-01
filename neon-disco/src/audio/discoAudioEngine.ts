import { AI_DISCO_TRACKS, type DiscoTrack } from './tracks';

interface AudioGraph {
  ctx: AudioContext;
  el: HTMLAudioElement;
  master: GainNode;
  sw: GainNode;
  f1: BiquadFilterNode;
  f2: BiquadFilterNode;
  dry: GainNode;
  wet: GainNode;
  foley: GainNode;
  analyser: AnalyserNode;
  freq: Uint8Array<ArrayBuffer>;
  noise: AudioBuffer;
}

export class DiscoAudioEngine {
  private g: AudioGraph | null = null;
  private track: DiscoTrack = AI_DISCO_TRACKS[0];
  private playing = false;
  private muted = false;
  private progress = 0;
  private lastP = -1;
  private lastMuted = false;
  private smoothBass = 0;
  private peakBeat = 0;

  private init(): AudioGraph | null {
    if (this.g) return this.g;
    const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;

    const ctx = new Ctor();
    const el = new Audio();
    el.crossOrigin = 'anonymous';
    el.loop = true;
    el.preload = 'auto';
    el.src = this.track.url;

    const src = ctx.createMediaElementSource(el);
    const sw = ctx.createGain();
    const f1 = ctx.createBiquadFilter();
    const f2 = ctx.createBiquadFilter();
    f1.type = f2.type = 'lowpass';
    f1.frequency.value = 185;
    f2.frequency.value = 210;
    f1.Q.value = 0.85;
    f2.Q.value = 0.65;

    const irLen = Math.floor(ctx.sampleRate * 0.65);
    const ir = ctx.createBuffer(2, irLen, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch);
      for (let i = 0, lp = 0; i < irLen; i++) {
        lp += 0.22 * ((Math.random() * 2 - 1) * Math.pow(1 - i / irLen, 2.6) - lp);
        d[i] = lp * 0.58;
      }
    }
    const conv = ctx.createConvolver();
    conv.buffer = ir;

    const dry = ctx.createGain();
    const wet = ctx.createGain();
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.ratio.value = 3;
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.55;

    src.connect(sw).connect(f1).connect(f2);
    f2.connect(dry).connect(master);
    f2.connect(conv).connect(wet).connect(master);
    master.connect(comp).connect(analyser).connect(ctx.destination);

    const foley = ctx.createGain();
    foley.gain.value = 0.36;
    foley.connect(ctx.destination);

    const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.04), ctx.sampleRate);
    const nd = noise.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;

    this.g = { ctx, el, master, sw, f1, f2, dry, wet, foley, analyser, freq: new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount)), noise };
    return this.g;
  }

  unlock() {
    const g = this.init();
    if (g?.ctx.state === 'suspended') {
      void g.ctx.resume().then(() => {
        if (this.progress > 0.025 && !this.playing) this.start();
        this.lastP = -1;
        this.updateProgress(this.progress);
      });
    }
  }

  setMuted(m: boolean) {
    this.muted = m;
    this.updateProgress(this.progress);
  }

  selectTrack(id: string) {
    const next = AI_DISCO_TRACKS.find((t) => t.id === id);
    if (!next || next.id === this.track.id) return;
    this.track = next;
    const g = this.init();
    if (!g) return;
    const now = g.ctx.currentTime;
    g.sw.gain.cancelScheduledValues(now);
    g.sw.gain.setValueAtTime(g.sw.gain.value, now);
    g.sw.gain.linearRampToValueAtTime(0.001, now + 0.075);

    window.setTimeout(() => {
      if (!this.g || this.track.id !== next.id) return;
      this.g.el.src = next.url;
      this.g.el.currentTime = 0;
      if (this.playing || this.progress > 0.025) {
        this.playing = true;
        void this.g.el.play().catch(() => {});
      }
      const t2 = this.g.ctx.currentTime;
      this.g.sw.gain.cancelScheduledValues(t2);
      this.g.sw.gain.setValueAtTime(0.001, t2);
      this.g.sw.gain.linearRampToValueAtTime(1, t2 + 0.14);
    }, 80);
  }

  updateProgress(p: number) {
    this.progress = Math.max(0, Math.min(1, p));
    if (this.progress > 0.025 && !this.playing && this.g) this.start();
    else if (this.progress <= 0.006 && this.playing) this.stop();

    const g = this.g;
    if (!g || (Math.abs(this.progress - this.lastP) < 0.001 && this.muted === this.lastMuted)) return;
    this.lastP = this.progress;
    this.lastMuted = this.muted;

    const now = g.ctx.currentTime;
    const nyq = Math.max(3200, g.ctx.sampleRate * 0.45);
    const cutoff = Math.min(185 * Math.pow(100, Math.pow(this.progress, 1.35)), nyq);
    g.f1.frequency.setTargetAtTime(cutoff, now, 0.035);
    g.f2.frequency.setTargetAtTime(Math.min(cutoff * 1.12, nyq), now, 0.035);
    g.f1.Q.setTargetAtTime(0.72 + Math.sin(this.progress * Math.PI) * 1.05, now, 0.035);
    g.wet.gain.setTargetAtTime(0.14 + Math.sin(this.progress * Math.PI) * 0.32, now, 0.035);
    g.dry.gain.setTargetAtTime(0.7 + this.progress * 0.28, now, 0.035);
    g.master.gain.setTargetAtTime(this.muted ? 0.0001 : Math.max(0.0001, Math.pow(this.progress, 0.72) * 0.78), now, 0.035);
  }

  playSwitchClick(toOn: boolean) {
    if (this.muted) return;
    const g = this.init();
    if (!g) return;
    if (g.ctx.state === 'suspended') void g.ctx.resume();

    const now = g.ctx.currentTime;
    const osc = g.ctx.createOscillator();
    const og = g.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(toOn ? 300 : 230, now);
    osc.frequency.exponentialRampToValueAtTime(toOn ? 110 : 85, now + 0.05);
    og.gain.setValueAtTime(0.001, now);
    og.gain.linearRampToValueAtTime(0.24, now + 0.004);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(og).connect(g.foley);
    osc.start(now);
    osc.stop(now + 0.075);

    const ns = g.ctx.createBufferSource();
    ns.buffer = g.noise;
    const bp = g.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = toOn ? 2300 : 1650;
    bp.Q.value = 3;
    const ng = g.ctx.createGain();
    ng.gain.setValueAtTime(0.14, now);
    ng.gain.exponentialRampToValueAtTime(0.001, now + 0.02);
    ns.connect(bp).connect(ng).connect(g.foley);
    ns.start(now);
    ns.stop(now + 0.024);
  }

  sampleBeatPulse(dt: number): number {
    this.peakBeat *= Math.exp(-dt * 11.2);
    if (this.g && this.playing && !this.muted) {
      this.g.analyser.getByteFrequencyData(this.g.freq);
      const bass = (this.g.freq[0] * 1.15 + this.g.freq[1] + this.g.freq[2] * 0.55) / 688.5;
      const punch = Math.min(1, Math.max(0, bass - this.smoothBass * 0.88) * 4.4 + Math.max(0, bass - 0.54) * 1.45);
      this.smoothBass += (bass - this.smoothBass) * (1 - Math.exp(-dt * 7.2));
      if (punch > this.peakBeat) this.peakBeat = punch;
    }
    return Math.min(1, this.peakBeat);
  }

  injectVisualBeat(v = 0.9) {
    if (v > this.peakBeat) this.peakBeat = v;
  }

  private start() {
    if (!this.g || this.playing) return;
    this.playing = true;
    void this.g.el.play().catch(() => { this.playing = false; });
  }

  private stop() {
    if (!this.playing) return;
    this.playing = false;
    this.g?.el.pause();
  }

  dispose() {
    this.stop();
    if (this.g) {
      this.g.el.src = '';
      void this.g.ctx.close();
      this.g = null;
    }
  }
}
