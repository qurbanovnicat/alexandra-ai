// Professional Web Audio Ambient Sound Generator
// 100% browser native, zero latency, ultra-realistic relaxing study soundscapes

export type AmbientSoundType = 'off' | 'rain' | 'fireplace' | 'waves' | 'alpha432' | 'breeze';

class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private currentMode: AmbientSoundType = 'off';
  private masterGain: GainNode | null = null;
  private activeNodes: (AudioNode | number)[] = [];
  private volume: number = 0.45;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  public setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  public getVolume(): number {
    return this.volume;
  }

  public stop() {
    this.currentMode = 'off';
    this.activeNodes.forEach((node) => {
      if (typeof node === 'number') {
        clearInterval(node);
      } else if (node && typeof (node as any).stop === 'function') {
        try {
          (node as any).stop();
        } catch {}
      } else if (node && typeof (node as any).disconnect === 'function') {
        try {
          (node as any).disconnect();
        } catch {}
      }
    });
    this.activeNodes = [];
  }

  public getMode(): AmbientSoundType {
    return this.currentMode;
  }

  public play(mode: AmbientSoundType) {
    this.stop();
    if (mode === 'off') return;

    this.initContext();
    if (!this.ctx || !this.masterGain) return;

    this.currentMode = mode;

    switch (mode) {
      case 'rain':
        this.playOxfordRain();
        break;
      case 'fireplace':
        this.playCozyFireplace();
        break;
      case 'waves':
        this.playOceanWaves();
        break;
      case 'alpha432':
        this.playAlpha432Hz();
        break;
      case 'breeze':
        this.playMountainBreeze();
        break;
    }
  }

  // 1. 🌧️ Oxford Rain on Window with distant soft rumble
  private playOxfordRain() {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(2, bufferSize, this.ctx.sampleRate);
    const left = noiseBuffer.getChannelData(0);
    const right = noiseBuffer.getChannelData(1);

    for (let i = 0; i < bufferSize; i++) {
      left[i] = (Math.random() * 2 - 1) * 0.15;
      right[i] = (Math.random() * 2 - 1) * 0.15;
    }

    const rainSource = this.ctx.createBufferSource();
    rainSource.buffer = noiseBuffer;
    rainSource.loop = true;

    // Rain highpass & lowpass for gentle window patter
    const highpass = this.ctx.createBiquadFilter();
    highpass.type = 'highpass';
    highpass.frequency.setValueAtTime(450, this.ctx.currentTime);

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(3200, this.ctx.currentTime);

    rainSource.connect(highpass);
    highpass.connect(lowpass);
    lowpass.connect(this.masterGain);
    rainSource.start();
    this.activeNodes.push(rainSource, highpass, lowpass);

    // Occasional gentle raindrop impacts
    const dropInterval = window.setInterval(() => {
      if (!this.ctx || !this.masterGain || this.currentMode !== 'rain') return;
      try {
        const osc = this.ctx.createOscillator();
        const dropGain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600 + Math.random() * 800, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(200, this.ctx.currentTime + 0.08);

        dropGain.gain.setValueAtTime(0.04, this.ctx.currentTime);
        dropGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.08);

        osc.connect(dropGain);
        dropGain.connect(this.masterGain);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.09);
      } catch {}
    }, 380);

    this.activeNodes.push(dropInterval);
  }

  // 2. 🔥 Cozy Fireplace & Crackling Ember Logs
  private playCozyFireplace() {
    if (!this.ctx || !this.masterGain) return;
    
    // Low warm fire rumble
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 1.8;
    }

    const rumbleSource = this.ctx.createBufferSource();
    rumbleSource.buffer = noiseBuffer;
    rumbleSource.loop = true;

    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(280, this.ctx.currentTime);

    const rumbleGain = this.ctx.createGain();
    rumbleGain.gain.setValueAtTime(0.35, this.ctx.currentTime);

    rumbleSource.connect(lowpass);
    lowpass.connect(rumbleGain);
    rumbleGain.connect(this.masterGain);
    rumbleSource.start();
    this.activeNodes.push(rumbleSource, lowpass, rumbleGain);

    // Realistic random wood crackles and pops
    const crackleInterval = window.setInterval(() => {
      if (!this.ctx || !this.masterGain || this.currentMode !== 'fireplace') return;
      if (Math.random() > 0.4) {
        try {
          const osc = this.ctx.createOscillator();
          const popGain = this.ctx.createGain();
          osc.type = Math.random() > 0.5 ? 'triangle' : 'square';
          osc.frequency.setValueAtTime(1500 + Math.random() * 2500, this.ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.04);

          popGain.gain.setValueAtTime(0.08 + Math.random() * 0.08, this.ctx.currentTime);
          popGain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 0.05);

          osc.connect(popGain);
          popGain.connect(this.masterGain);
          osc.start();
          osc.stop(this.ctx.currentTime + 0.06);
        } catch {}
      }
    }, 180);

    this.activeNodes.push(crackleInterval);
  }

  // 3. 🌊 Gentle Ocean Waves Swell
  private playOceanWaves() {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.25;
    }

    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = noiseBuffer;
    noiseSource.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(350, this.ctx.currentTime);

    // LFO to create realistic rhythmic 0.12Hz wave swell
    const lfo = this.ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(0.12, this.ctx.currentTime); // ~8 second swell

    const lfoGain = this.ctx.createGain();
    lfoGain.gain.setValueAtTime(280, this.ctx.currentTime);
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    const waveGain = this.ctx.createGain();
    waveGain.gain.setValueAtTime(0.4, this.ctx.currentTime);

    noiseSource.connect(filter);
    filter.connect(waveGain);
    waveGain.connect(this.masterGain);

    noiseSource.start();
    lfo.start();
    this.activeNodes.push(noiseSource, filter, lfo, lfoGain, waveGain);
  }

  // 4. 🪐 432Hz Alpha Harmonic Ambient Pad (Brian Eno / Interstellar Style)
  private playAlpha432Hz() {
    if (!this.ctx || !this.masterGain) return;
    // Harmonically tuned frequencies: 432Hz (Fundamental), 216Hz (Sub), 324Hz (Fifth), 540Hz (Major Third)
    const freqs = [108, 216, 324, 432, 540];

    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq + (idx * 0.3), this.ctx.currentTime);

      // Subtle slow detune vibrato
      const vibrato = this.ctx.createOscillator();
      vibrato.frequency.setValueAtTime(0.08 + idx * 0.03, this.ctx.currentTime);
      const vibratoGain = this.ctx.createGain();
      vibratoGain.gain.setValueAtTime(1.5, this.ctx.currentTime);
      vibrato.connect(vibratoGain);
      vibratoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0.07 / (idx + 1), this.ctx.currentTime);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start();
      vibrato.start();
      this.activeNodes.push(osc, gain, vibrato, vibratoGain);
    });
  }

  // 5. 🍃 Calm Mountain Breeze & Forest Canopy
  private playMountainBreeze() {
    if (!this.ctx || !this.masterGain) return;
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.15;
    }

    const source = this.ctx.createBufferSource();
    source.buffer = noiseBuffer;
    source.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(500, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.2, this.ctx.currentTime);

    // Wind modulation
    const windLfo = this.ctx.createOscillator();
    windLfo.type = 'sine';
    windLfo.frequency.setValueAtTime(0.18, this.ctx.currentTime);
    const windGain = this.ctx.createGain();
    windGain.gain.setValueAtTime(250, this.ctx.currentTime);
    windLfo.connect(windGain);
    windGain.connect(filter.frequency);

    const masterBreezeGain = this.ctx.createGain();
    masterBreezeGain.gain.setValueAtTime(0.35, this.ctx.currentTime);

    source.connect(filter);
    filter.connect(masterBreezeGain);
    masterBreezeGain.connect(this.masterGain);

    source.start();
    windLfo.start();
    this.activeNodes.push(source, filter, windLfo, windGain, masterBreezeGain);
  }
}

export const ambientSound = new AmbientSoundEngine();
