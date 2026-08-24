/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

// High-fidelity Procedural Web Audio Engine + Custom Audio File Support for Raw B Tracks

class AudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private currentTrackId: string | null = null;
  private intervalId: any = null;
  private step: number = 0;
  private gainNode: GainNode | null = null;
  private analyserNode: AnalyserNode | null = null;
  private currentHtmlAudio: HTMLAudioElement | null = null;
  private onStateChangeListeners: Array<(isPlaying: boolean, trackId: string | null, progress: number) => void> = [];

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.gainNode = this.ctx.createGain();
        this.analyserNode = this.ctx.createAnalyser();
        this.analyserNode.fftSize = 64;
        this.gainNode.connect(this.analyserNode);
        this.analyserNode.connect(this.ctx.destination);
        this.gainNode.gain.setValueAtTime(0.35, this.ctx.currentTime);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public subscribe(listener: (isPlaying: boolean, trackId: string | null, progress: number) => void) {
    this.onStateChangeListeners.push(listener);
    return () => {
      this.onStateChangeListeners = this.onStateChangeListeners.filter(l => l !== listener);
    };
  }

  private notify(progress: number = 0) {
    this.onStateChangeListeners.forEach(l => l(this.isPlaying, this.currentTrackId, progress));
  }

  public playCustomAudio(url: string, trackId: string) {
    this.stop();
    this.currentTrackId = trackId;
    this.currentHtmlAudio = new Audio(url);
    this.currentHtmlAudio.volume = 0.8;
    this.currentHtmlAudio.play();
    this.isPlaying = true;
    this.notify(0);

    this.currentHtmlAudio.ontimeupdate = () => {
      if (this.currentHtmlAudio && this.currentHtmlAudio.duration) {
        const progress = (this.currentHtmlAudio.currentTime / this.currentHtmlAudio.duration) * 100;
        this.notify(progress);
      }
    };

    this.currentHtmlAudio.onended = () => {
      this.isPlaying = false;
      this.notify(100);
    };
  }

  public playProceduralBeat(trackId: string, bpm: number = 90) {
    this.initContext();
    if (!this.ctx || !this.gainNode) return;

    if (this.currentTrackId === trackId && this.isPlaying) {
      this.pause();
      return;
    }

    this.stop();
    this.isPlaying = true;
    this.currentTrackId = trackId;
    this.step = 0;

    const stepTimeMs = (60 / bpm / 4) * 1000;
    const totalStepsInLoop = 64; // 4 bars

    this.intervalId = setInterval(() => {
      if (!this.isPlaying || !this.ctx) return;
      
      const time = this.ctx.currentTime;
      const beatStep = this.step % 16;

      // Kick drum on 0, 6, 8, 10
      if (beatStep === 0 || beatStep === 8 || (trackId.includes('3') && (beatStep === 6 || beatStep === 14)) || (trackId.includes('5') && beatStep === 10)) {
        this.trigger808Kick(time);
      }

      // Snare / Clap on 4, 12
      if (beatStep === 4 || beatStep === 12) {
        this.triggerSnare(time, trackId.includes('8') || trackId.includes('3'));
      }

      // Closed Hi-hat on every even step, roll on 14, 15
      if (beatStep % 2 === 0 || beatStep === 14 || beatStep === 15) {
        this.triggerHiHat(time, beatStep === 14 || beatStep === 15);
      }

      // Bassline & Chord stabs based on track vibe
      this.triggerBassAndMelody(time, beatStep, trackId);

      this.step++;
      const progress = ((this.step % totalStepsInLoop) / totalStepsInLoop) * 100;
      this.notify(progress);
    }, stepTimeMs);

    this.notify(0);
  }

  private trigger808Kick(time: number) {
    if (!this.ctx || !this.gainNode) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(140, time);
    osc.frequency.exponentialRampToValueAtTime(45, time + 0.08);
    osc.frequency.exponentialRampToValueAtTime(30, time + 0.35);

    gain.gain.setValueAtTime(1.0, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.4);

    osc.connect(gain);
    gain.connect(this.gainNode);

    osc.start(time);
    osc.stop(time + 0.42);
  }

  private triggerSnare(time: number, isClap: boolean) {
    if (!this.ctx || !this.gainNode) return;

    // Noise buffer for snare snap
    const bufferSize = this.ctx.sampleRate * 0.18;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const noiseFilter = this.ctx.createBiquadFilter();
    noiseFilter.type = isClap ? 'bandpass' : 'highpass';
    noiseFilter.frequency.value = isClap ? 1200 : 1000;

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.6, time);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);

    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.gainNode);

    noise.start(time);
    noise.stop(time + 0.18);

    // Tonal body
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, time);
    osc.frequency.exponentialRampToValueAtTime(100, time + 0.08);

    oscGain.gain.setValueAtTime(0.5, time);
    oscGain.gain.exponentialRampToValueAtTime(0.001, time + 0.1);

    osc.connect(oscGain);
    oscGain.connect(this.gainNode);
    osc.start(time);
    osc.stop(time + 0.1);
  }

  private triggerHiHat(time: number, isRoll: boolean) {
    if (!this.ctx || !this.gainNode) return;

    const bufferSize = this.ctx.sampleRate * (isRoll ? 0.03 : 0.05);
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.value = 7500;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(isRoll ? 0.2 : 0.35, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + (isRoll ? 0.03 : 0.05));

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.gainNode);

    noise.start(time);
    noise.stop(time + (isRoll ? 0.03 : 0.05));
  }

  private triggerBassAndMelody(time: number, step: number, trackId: string) {
    if (!this.ctx || !this.gainNode) return;

    // Bass notes progression
    const bassFreqs = [55, 65.41, 73.42, 49]; // A1, C2, D2, G1
    const currentBassNote = bassFreqs[Math.floor(this.step / 16) % bassFreqs.length];

    if (step === 0 || step === 3 || step === 8 || step === 11) {
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(currentBassNote, time);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(320, time);
      filter.frequency.exponentialRampToValueAtTime(120, time + 0.3);

      gain.gain.setValueAtTime(0.4, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.35);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.gainNode);

      osc.start(time);
      osc.stop(time + 0.38);
    }

    // Synth Melody Pluck on select steps
    if (step === 2 || step === 7 || step === 10 || step === 14) {
      const melodyFreqs = [440, 523.25, 659.25, 587.33, 392.0];
      const melodyFreq = melodyFreqs[(step + Math.floor(this.step / 8)) % melodyFreqs.length];

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = trackId.includes('9') ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(melodyFreq, time);

      filter.type = 'lowpass';
      filter.frequency.value = 2200;

      gain.gain.setValueAtTime(0.18, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.25);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.gainNode);

      osc.start(time);
      osc.stop(time + 0.28);
    }
  }

  public pause() {
    this.isPlaying = false;
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this.currentHtmlAudio) {
      this.currentHtmlAudio.pause();
    }
    this.notify(0);
  }

  public stop() {
    this.pause();
    this.currentTrackId = null;
    if (this.currentHtmlAudio) {
      this.currentHtmlAudio.pause();
      this.currentHtmlAudio.currentTime = 0;
      this.currentHtmlAudio = null;
    }
    this.step = 0;
    this.notify(0);
  }

  public getPlaybackState() {
    return {
      isPlaying: this.isPlaying,
      currentTrackId: this.currentTrackId
    };
  }

  public setVolume(val: number) {
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(Math.max(0, Math.min(1, val)), this.ctx.currentTime);
    }
    if (this.currentHtmlAudio) {
      this.currentHtmlAudio.volume = Math.max(0, Math.min(1, val));
    }
  }

  public getVisualizerData(): number[] {
    if (!this.analyserNode) {
      return Array(16).fill(10);
    }
    const data = new Uint8Array(this.analyserNode.frequencyBinCount);
    this.analyserNode.getByteFrequencyData(data);
    const result: number[] = [];
    const step = Math.floor(data.length / 16);
    for (let i = 0; i < 16; i++) {
      result.push(data[i * step] || 10);
    }
    return result;
  }
}

export const audioEngine = new AudioEngine();
