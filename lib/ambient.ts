export type SoundStyle = 0 | 1 | 2;
export const SOUND_NAMES = ["Calm pad", "Soft chimes", "Soft rain"] as const;

const CHORDS = [
  [146.83, 220, 277.18, 369.99],
  [130.81, 196, 293.66, 329.63],
  [164.81, 246.94, 329.63, 392],
  [146.83, 220, 293.66, 329.63],
  [130.81, 196, 261.63, 329.63],
  [146.83, 220, 277.18, 369.99],
];
const PENTATONIC = [293.66, 329.63, 369.99, 440, 493.88, 587.33];

/**
 * Generates calm ambient sound in the browser with the Web Audio API
 * (no audio files, no licensing). Three styles: pad, chimes, rain.
 */
export function createAmbientEngine() {
  const Ctor =
    window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;

  const ac = new Ctor();
  const master = ac.createGain();
  master.gain.value = 0;
  master.connect(ac.destination);

  const padBus = ac.createGain();
  const padFilter = ac.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 900;
  padBus.connect(padFilter).connect(master);

  const chimeBus = ac.createGain();
  chimeBus.gain.value = 0;
  chimeBus.connect(master);
  const rainBus = ac.createGain();
  rainBus.gain.value = 0;
  rainBus.connect(master);

  // Echo for the chimes
  const delay = ac.createDelay(1);
  delay.delayTime.value = 0.5;
  const feedback = ac.createGain();
  feedback.gain.value = 0.38;
  delay.connect(feedback).connect(delay);
  delay.connect(chimeBus);

  // Pad: four slowly breathing oscillators
  const oscs: OscillatorNode[] = CHORDS[0].map((freq, i) => {
    const osc = ac.createOscillator();
    osc.type = i % 2 ? "triangle" : "sine";
    osc.frequency.value = freq;
    osc.detune.value = (i - 1.5) * 4;
    const gain = ac.createGain();
    gain.gain.value = 0.22;
    osc.connect(gain).connect(padBus);
    osc.start();
    const lfo = ac.createOscillator();
    lfo.frequency.value = 0.07 + i * 0.03;
    const lfoGain = ac.createGain();
    lfoGain.gain.value = 0.12;
    lfo.connect(lfoGain).connect(gain.gain);
    lfo.start();
    return osc;
  });

  // Rain: filtered noise loop
  const len = ac.sampleRate * 3;
  const buffer = ac.createBuffer(1, len, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * 0.6;
  const noise = ac.createBufferSource();
  noise.buffer = buffer;
  noise.loop = true;
  const hp = ac.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 700;
  const lp = ac.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 3500;
  noise.connect(hp).connect(lp).connect(rainBus);
  noise.start();

  let on = false;
  let style: SoundStyle = 0;
  let timer: number | undefined;

  function ring() {
    const t = ac.currentTime;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = "sine";
    osc.frequency.value = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)];
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.7, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 3.6);
    osc.connect(gain);
    gain.connect(chimeBus);
    gain.connect(delay);
    osc.start(t);
    osc.stop(t + 3.7);
  }

  function chimeLoop() {
    window.clearTimeout(timer);
    if (!on || style !== 1) return;
    ring();
    timer = window.setTimeout(chimeLoop, 1800 + Math.random() * 2600);
  }

  return {
    resume() {
      void ac.resume();
    },
    apply(nextOn: boolean, nextStyle: SoundStyle) {
      on = nextOn;
      style = nextStyle;
      const t = ac.currentTime;
      master.gain.setTargetAtTime(on ? 0.13 : 0, t, on ? 1.5 : 0.5);
      padBus.gain.setTargetAtTime([1, 0.3, 0.3][style], t, 1);
      chimeBus.gain.setTargetAtTime(style === 1 ? 1 : 0, t, 1);
      rainBus.gain.setTargetAtTime(style === 2 ? 1 : 0, t, 1.5);
      chimeLoop();
    },
    chord(room: number) {
      if (room < 0) return;
      const chord = CHORDS[room % CHORDS.length];
      oscs.forEach((o, i) => o.frequency.setTargetAtTime(chord[i], ac.currentTime, 2.2));
    },
    destroy() {
      window.clearTimeout(timer);
      void ac.close();
    },
  };
}

export type AmbientEngine = NonNullable<ReturnType<typeof createAmbientEngine>>;
