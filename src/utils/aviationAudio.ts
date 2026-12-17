/**
 * Procedural Aviation Soundscape & Cockpit Interaction Audio Engine
 *
 * Uses native Web Audio API to synthesize subtle, realistic cabin ambience,
 * distant low-frequency aircraft hum, an opening avionics readiness chime,
 * and refined cockpit interaction tones without relying on external audio URLs.
 *
 * Design guarantees:
 * - Zero UI controls, popups, or permission prompts.
 * - Automatic playback attempt with seamless first-gesture fallback.
 * - Strict single-channel SFX gating (never plays multiple sound effects simultaneously).
 * - Graceful tab-visibility ducking when students open external tabs.
 * - All audio calls safely guarded so navigation always works even if audio is blocked.
 */

type AudioContextConstructor = typeof AudioContext;

class AviationAudioEngine {
  private ctx: AudioContext | null = null;
  private ambienceMasterGain: GainNode | null = null;
  private activeSfxGain: GainNode | null = null;
  private ambienceStarted = false;
  private startupPlayed = false;
  private unlockBound = false;
  private initialized = false;
  private lastInterfaceTick = 0;

  private readonly AMBIENCE_TARGET_GAIN = 0.042;

  private getAudioContextClass(): AudioContextConstructor | null {
    if (typeof window === 'undefined') return null;
    if (typeof AudioContext !== 'undefined') return AudioContext;
    const win = window as unknown as { webkitAudioContext?: AudioContextConstructor };
    return win.webkitAudioContext || null;
  }

  private ensureContext(): AudioContext | null {
    try {
      if (this.ctx) return this.ctx;
      const AudioCtx = this.getAudioContextClass();
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      return this.ctx;
    } catch {
      return null;
    }
  }

  /**
   * Initialize audio engine on page mount.
   * Attempts immediate autoplay; if restricted by browser policy,
   * attaches silent one-time listeners to activate on first user interaction.
   */
  public init(): () => void {
    if (this.initialized || typeof window === 'undefined') {
      return () => {};
    }
    this.initialized = true;

    const handleVisibilityChange = () => {
      try {
        if (!this.ctx || !this.ambienceMasterGain) return;
        const now = this.ctx.currentTime;
        this.ambienceMasterGain.gain.cancelScheduledValues(now);
        this.ambienceMasterGain.gain.setValueAtTime(this.ambienceMasterGain.gain.value, now);
        if (document.hidden) {
          this.ambienceMasterGain.gain.linearRampToValueAtTime(0.0001, now + 0.6);
        } else if (this.ctx.state === 'running') {
          this.ambienceMasterGain.gain.linearRampToValueAtTime(this.AMBIENCE_TARGET_GAIN, now + 1.2);
        }
      } catch {
        // Ignore audio scheduling errors
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Attempt immediate autoplay
    const ctx = this.ensureContext();
    if (ctx) {
      if (ctx.state === 'running') {
        this.startAmbience(ctx);
        this.playOpeningStartupChime(ctx);
      } else {
        ctx
          .resume()
          .then(() => {
            if (ctx.state === 'running') {
              this.startAmbience(ctx);
              this.playOpeningStartupChime(ctx);
            }
          })
          .catch(() => {
            // Autoplay prevented — silently wait for first interaction
          });
        this.bindFirstInteractionUnlock();
      }
    }

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      this.unbindFirstInteractionUnlock();
      this.dispose();
    };
  }

  private handleFirstGesture = (event: Event) => {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;

      // If the user's very first interaction is clicking an explicit Step button,
      // skip the opening startup chime so only the Step confirmation tone plays.
      const target = event.target as HTMLElement | null;
      const isStepAction = Boolean(target?.closest('[data-aviation-step-cta="true"]'));

      const activate = () => {
        this.startAmbience(ctx);
        if (!isStepAction) {
          this.playOpeningStartupChime(ctx);
        } else {
          this.startupPlayed = true;
        }
      };

      if (ctx.state === 'suspended') {
        ctx
          .resume()
          .then(activate)
          .catch(() => {});
      } else if (ctx.state === 'running') {
        activate();
      }
    } catch {
      // Never block interaction
    } finally {
      this.unbindFirstInteractionUnlock();
    }
  };

  private bindFirstInteractionUnlock() {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;
    const opts: AddEventListenerOptions = { capture: true, passive: true };
    window.addEventListener('pointerdown', this.handleFirstGesture, opts);
    window.addEventListener('touchstart', this.handleFirstGesture, opts);
    window.addEventListener('keydown', this.handleFirstGesture, opts);
  }

  private unbindFirstInteractionUnlock() {
    if (!this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = false;
    const opts: EventListenerOptions = { capture: true };
    window.removeEventListener('pointerdown', this.handleFirstGesture, opts);
    window.removeEventListener('touchstart', this.handleFirstGesture, opts);
    window.removeEventListener('keydown', this.handleFirstGesture, opts);
  }

  /**
   * Generates soft, realistic pressurized aircraft cabin airflow + distant
   * subtle propeller/turbine cruise harmonics at a very gentle background level.
   */
  private startAmbience(ctx: AudioContext) {
    if (this.ambienceStarted) return;
    this.ambienceStarted = true;

    try {
      const now = ctx.currentTime;
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, now);
      masterGain.gain.linearRampToValueAtTime(this.AMBIENCE_TARGET_GAIN, now + 2.8);
      masterGain.connect(ctx.destination);
      this.ambienceMasterGain = masterGain;

      // 1. Soft pink/brown filtered cabin airflow noise buffer (6s seamless loop)
      const duration = 6;
      const sampleRate = ctx.sampleRate;
      const frameCount = sampleRate * duration;
      const noiseBuffer = ctx.createBuffer(1, frameCount, sampleRate);
      const data = noiseBuffer.getChannelData(0);

      let lastOut = 0;
      for (let i = 0; i < frameCount; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.028 * white) / 1.028;
        data[i] = lastOut * 2.4;
      }

      // Crossfade edges for click-free looping
      const fadeSamples = Math.floor(sampleRate * 0.35);
      for (let i = 0; i < fadeSamples; i++) {
        const ratio = i / fadeSamples;
        const endIdx = frameCount - fadeSamples + i;
        data[i] = data[i] * ratio + data[endIdx] * (1 - ratio);
      }

      const noiseSource = ctx.createBufferSource();
      noiseSource.buffer = noiseBuffer;
      noiseSource.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(270, now);
      lowpass.Q.setValueAtTime(0.65, now);

      const cabinBand = ctx.createBiquadFilter();
      cabinBand.type = 'peaking';
      cabinBand.frequency.setValueAtTime(115, now);
      cabinBand.gain.setValueAtTime(2.5, now);
      cabinBand.Q.setValueAtTime(0.9, now);

      const airflowGain = ctx.createGain();
      airflowGain.gain.setValueAtTime(0.75, now);

      noiseSource.connect(lowpass);
      lowpass.connect(cabinBand);
      cabinBand.connect(airflowGain);
      airflowGain.connect(masterGain);
      noiseSource.start(now);

      // 2. Very subtle distant cruise hum (smooth, warm, non-fatiguing)
      const humFundamental = ctx.createOscillator();
      humFundamental.type = 'sine';
      humFundamental.frequency.setValueAtTime(84, now);

      const humHarmonic = ctx.createOscillator();
      humHarmonic.type = 'triangle';
      humHarmonic.frequency.setValueAtTime(168, now);

      const humFilter = ctx.createBiquadFilter();
      humFilter.type = 'lowpass';
      humFilter.frequency.setValueAtTime(210, now);

      const humGain = ctx.createGain();
      humGain.gain.setValueAtTime(0.11, now);

      // Gentle breathing LFO simulating distant aircraft passing aloft
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.11, now);
      const lfoDepth = ctx.createGain();
      lfoDepth.gain.setValueAtTime(0.035, now);
      lfo.connect(lfoDepth);
      lfoDepth.connect(humGain.gain);

      humFundamental.connect(humFilter);
      humHarmonic.connect(humFilter);
      humFilter.connect(humGain);
      humGain.connect(masterGain);

      humFundamental.start(now);
      humHarmonic.start(now);
      lfo.start(now);
    } catch {
      // Silently ignore if ambience synthesis fails
    }
  }

  /**
   * Allocates the single active SFX channel, softly muting any previous
   * sound effect so multiple effects never overlap.
   */
  private createExclusiveSfxChannel(ctx: AudioContext): GainNode {
    const now = ctx.currentTime;
    if (this.activeSfxGain) {
      try {
        const prev = this.activeSfxGain;
        prev.gain.cancelScheduledValues(now);
        prev.gain.setValueAtTime(Math.max(prev.gain.value, 0.0001), now);
        prev.gain.exponentialRampToValueAtTime(0.0001, now + 0.018);
        setTimeout(() => {
          try {
            prev.disconnect();
          } catch {
            // ignore
          }
        }, 40);
      } catch {
        // ignore
      }
    }

    const channel = ctx.createGain();
    channel.gain.setValueAtTime(1, now);
    channel.connect(ctx.destination);
    this.activeSfxGain = channel;
    return channel;
  }

  private runWithRunningContext(fn: (ctx: AudioContext) => void) {
    try {
      const ctx = this.ensureContext();
      if (!ctx) return;

      const execute = () => {
        this.startAmbience(ctx);
        fn(ctx);
      };

      if (ctx.state === 'suspended') {
        ctx
          .resume()
          .then(execute)
          .catch(() => {});
      } else if (ctx.state === 'running') {
        execute();
      }
    } catch {
      // Never throw on audio playback
    }
  }

  /**
   * Gentle avionics startup chime played once during the opening sequence.
   */
  private playOpeningStartupChime(ctx: AudioContext) {
    if (this.startupPlayed) return;
    this.startupPlayed = true;

    try {
      const now = ctx.currentTime + 0.06;
      const channel = this.createExclusiveSfxChannel(ctx);

      const notes = [
        { freq: 587.33, start: 0, dur: 0.42, peak: 0.028 }, // D5
        { freq: 880.0, start: 0.13, dur: 0.65, peak: 0.032 }, // A5
      ];

      notes.forEach(({ freq, start, dur, peak }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + start);

        gain.gain.setValueAtTime(0.0001, now + start);
        gain.gain.linearRampToValueAtTime(peak, now + start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);

        osc.connect(gain);
        gain.connect(channel);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.04);
      });
    } catch {
      // ignore
    }
  }

  /**
   * Step 01 CTA: Soft cockpit electronic confirmation beep (clean glass-cockpit dual pulse).
   */
  public playStepOneConfirmation() {
    this.startupPlayed = true;
    this.runWithRunningContext((ctx) => {
      const now = ctx.currentTime;
      const channel = this.createExclusiveSfxChannel(ctx);

      const tones = [
        { freq: 1046.5, start: 0, dur: 0.095, peak: 0.055 }, // C6
        { freq: 1318.51, start: 0.085, dur: 0.22, peak: 0.062 }, // E6
      ];

      tones.forEach(({ freq, start, dur, peak }) => {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + start);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(3200, now + start);

        gain.gain.setValueAtTime(0.0001, now + start);
        gain.gain.linearRampToValueAtTime(peak, now + start + 0.009);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(channel);

        osc.start(now + start);
        osc.stop(now + start + dur + 0.03);
      });
    });
  }

  /**
   * Step 02 CTA: Subtle aviation toggle switch click followed by a warm
   * navigation confirmation chime.
   */
  public playStepTwoConfirmation() {
    this.startupPlayed = true;
    this.runWithRunningContext((ctx) => {
      const now = ctx.currentTime;
      const channel = this.createExclusiveSfxChannel(ctx);

      // 1. Subtle mechanical avionics switch transient (16ms)
      const clickLen = Math.floor(ctx.sampleRate * 0.016);
      const clickBuf = ctx.createBuffer(1, clickLen, ctx.sampleRate);
      const clickData = clickBuf.getChannelData(0);
      for (let i = 0; i < clickLen; i++) {
        const env = Math.exp((-i / clickLen) * 6.5);
        clickData[i] = (Math.random() * 2 - 1) * env;
      }

      const clickSrc = ctx.createBufferSource();
      clickSrc.buffer = clickBuf;

      const clickFilter = ctx.createBiquadFilter();
      clickFilter.type = 'bandpass';
      clickFilter.frequency.setValueAtTime(2200, now);
      clickFilter.Q.setValueAtTime(1.8, now);

      const clickGain = ctx.createGain();
      clickGain.gain.setValueAtTime(0.075, now);

      clickSrc.connect(clickFilter);
      clickFilter.connect(clickGain);
      clickGain.connect(channel);
      clickSrc.start(now);

      // 2. Refined ascending flight navigation confirmation tone
      const tones = [
        { freq: 880.0, start: 0.022, dur: 0.14, peak: 0.048 }, // A5
        { freq: 1174.66, start: 0.11, dur: 0.28, peak: 0.058 }, // D6
      ];

      tones.forEach(({ freq, start, dur, peak }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + start);

        gain.gain.setValueAtTime(0.0001, now + start);
        gain.gain.linearRampToValueAtTime(peak, now + start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);

        osc.connect(gain);
        gain.connect(channel);
        osc.start(now + start);
        osc.stop(now + start + dur + 0.03);
      });
    });
  }

  /**
   * Gentle electronic interface tone for secondary interactive elements
   * (e.g., smooth-scroll cue).
   */
  public playSubtleInterfaceSound() {
    const nowMs = Date.now();
    if (nowMs - this.lastInterfaceTick < 140) return;
    this.lastInterfaceTick = nowMs;

    this.runWithRunningContext((ctx) => {
      const now = ctx.currentTime;
      const channel = this.createExclusiveSfxChannel(ctx);

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(698.46, now); // F5
      osc.frequency.exponentialRampToValueAtTime(783.99, now + 0.055); // gentle rise to G5

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.032, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

      osc.connect(gain);
      gain.connect(channel);
      osc.start(now);
      osc.stop(now + 0.11);
    });
  }

  private dispose() {
    try {
      if (this.ctx) {
        this.ctx.close().catch(() => {});
        this.ctx = null;
      }
      this.ambienceMasterGain = null;
      this.activeSfxGain = null;
      this.ambienceStarted = false;
      this.initialized = false;
    } catch {
      // ignore
    }
  }
}

export const aviationAudio = new AviationAudioEngine();
