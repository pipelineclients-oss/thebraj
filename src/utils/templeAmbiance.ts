// Pure Web Audio API temple bell and meditative drone synthesizer
// Zero external mp3 dependencies, works completely offline

let audioCtx: AudioContext | null = null;
let droneOsc1: OscillatorNode | null = null;
let droneOsc2: OscillatorNode | null = null;
let droneGain: GainNode | null = null;
let isPlaying = false;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Gentle spiritual temple bell chime
export function playTempleChime() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Harmonic bell frequencies (F# fundamental ~ 370Hz + harmonics)
    const freqs = [370, 740, 1110, 1480, 2220];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      // Bell decay envelope
      const initialGain = 0.15 / (i + 1);
      gain.gain.setValueAtTime(initialGain, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 3.0 + i * 0.5);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 3.5 + i * 0.5);
    });
  } catch {
    // Audio context not allowed without interaction
  }
}

// Subtle meditative Om / Tanpura harmonic drone
export function toggleAmbiance(enable?: boolean): boolean {
  try {
    const ctx = getAudioContext();
    const shouldPlay = enable !== undefined ? enable : !isPlaying;

    if (shouldPlay && !isPlaying) {
      const now = ctx.currentTime;
      droneOsc1 = ctx.createOscillator();
      droneOsc2 = ctx.createOscillator();
      droneGain = ctx.createGain();

      // Deep meditative C# (138.6 Hz + 207.65 Hz fifth harmonic)
      droneOsc1.type = 'sine';
      droneOsc1.frequency.setValueAtTime(138.6, now);

      droneOsc2.type = 'sine';
      droneOsc2.frequency.setValueAtTime(207.65, now);

      droneGain.gain.setValueAtTime(0.001, now);
      droneGain.gain.exponentialRampToValueAtTime(0.04, now + 2.0); // Very soft background level

      droneOsc1.connect(droneGain);
      droneOsc2.connect(droneGain);
      droneGain.connect(ctx.destination);

      droneOsc1.start(now);
      droneOsc2.start(now);
      isPlaying = true;
      playTempleChime();
      return true;
    } else if (!shouldPlay && isPlaying) {
      if (droneGain && audioCtx) {
        const now = audioCtx.currentTime;
        droneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
        setTimeout(() => {
          droneOsc1?.stop();
          droneOsc2?.stop();
          droneOsc1?.disconnect();
          droneOsc2?.disconnect();
          isPlaying = false;
        }, 900);
      } else {
        isPlaying = false;
      }
      return false;
    }
  } catch {
    isPlaying = false;
  }
  return isPlaying;
}

export function isAmbiancePlaying(): boolean {
  return isPlaying;
}
