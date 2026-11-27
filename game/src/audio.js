// Procedural WebAudio synthesizer for rustic foley, abilities, and 5-zone chase tempo.
export function createAudio() {
  let ctx = null;
  let muted = false;
  let beatClock = 0;
  let beatStep = 0;

  function ensureContext() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return null;
      ctx = new AudioCtor();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freqStart, freqEnd, duration, type, gainPeak, delay = 0) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainPeak, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playNoise(duration, filterFreq, gainPeak) {
    const audio = ensureContext();
    if (!audio) return;
    const length = Math.max(1, Math.floor(audio.sampleRate * duration));
    const buffer = audio.createBuffer(1, length, audio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / length);
    }
    const src = audio.createBufferSource();
    src.buffer = buffer;
    const filter = audio.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = filterFreq;
    const gain = audio.createGain();
    gain.gain.setValueAtTime(gainPeak, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + duration);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(audio.destination);
    src.start();
  }

  function handleEvents(events) {
    if (muted || !events || events.length === 0) return;
    for (let i = 0; i < events.length; i += 1) {
      const ev = events[i];
      if (ev === 'jump') {
        playTone(270, 520, 0.13, 'triangle', 0.11);
      } else if (ev === 'flap') {
        playNoise(0.11, 780, 0.12);
        playTone(410, 660, 0.12, 'sine', 0.09);
      } else if (ev === 'dash') {
        playNoise(0.15, 1150, 0.14);
        playTone(440, 880, 0.14, 'triangle', 0.11);
      } else if (ev === 'decoy') {
        playTone(340, 260, 0.09, 'sawtooth', 0.07, 0.0);
        playTone(390, 290, 0.1, 'sawtooth', 0.07, 0.09);
      } else if (ev === 'baited') {
        playTone(210, 145, 0.14, 'triangle', 0.11);
        playTone(480, 720, 0.12, 'sine', 0.08, 0.08);
      } else if (ev === 'stealth') {
        playTone(520, 780, 0.14, 'sine', 0.09);
      } else if (ev === 'net_throw') {
        playNoise(0.14, 920, 0.1);
        playTone(320, 190, 0.12, 'triangle', 0.08);
      } else if (ev === 'corn') {
        playTone(620, 910, 0.11, 'sine', 0.1);
      } else if (ev === 'pumpkin') {
        playTone(520, 780, 0.1, 'triangle', 0.11);
        playTone(780, 1040, 0.12, 'triangle', 0.09, 0.06);
      } else if (ev === 'hide') {
        playNoise(0.16, 460, 0.1);
      } else if (ev === 'spotted') {
        playTone(640, 880, 0.09, 'sawtooth', 0.08);
        playTone(880, 660, 0.12, 'sawtooth', 0.08, 0.08);
      } else if (ev === 'close_call') {
        playTone(580, 1120, 0.14, 'triangle', 0.09);
      } else if (ev.startsWith('hit_')) {
        playNoise(0.2, 300, 0.14);
        playTone(230, 95, 0.22, 'sawtooth', 0.12);
      } else if (ev === 'escaped') {
        playTone(523, 523, 0.12, 'triangle', 0.12, 0.0);
        playTone(659, 659, 0.12, 'triangle', 0.12, 0.11);
        playTone(784, 784, 0.14, 'triangle', 0.12, 0.22);
        playTone(1046, 1046, 0.34, 'triangle', 0.14, 0.34);
      } else if (ev === 'caught') {
        playTone(360, 220, 0.18, 'sawtooth', 0.1, 0.0);
        playTone(220, 110, 0.34, 'sawtooth', 0.11, 0.18);
      }
    }
  }

  function tickMusic(dt, screen, zoneId) {
    if (muted || screen !== 'play') return;
    const tempos = [0.22, 0.2, 0.185, 0.175, 0.165];
    const tempo = tempos[Math.min(4, Math.max(0, zoneId))];
    beatClock += dt;
    if (beatClock < tempo) return;
    beatClock -= tempo;
    const bassNotes = [146.83, 146.83, 196.0, 220.0, 146.83, 164.81, 196.0, 220.0];
    const pluckNotes = [293.66, 369.99, 440.0, 587.33, 440.0, 392.0, 369.99, 329.63];
    const step = beatStep % 8;
    beatStep += 1;
    if (step % 2 === 0) {
      playTone(bassNotes[step], bassNotes[step] * 0.96, 0.12, 'triangle', 0.032);
    }
    playTone(pluckNotes[step], pluckNotes[step] * 0.99, 0.09, 'sine', 0.025);
  }

  function toggleMute() {
    muted = !muted;
    return muted;
  }

  return {
    unlock: ensureContext,
    handleEvents,
    tickMusic,
    toggleMute,
    isMuted: () => muted,
  };
}
