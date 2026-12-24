import { useEffect, useRef, useState } from 'react';

// A quiet, synthetic breeze and a sparse pentatonic pattern. No audio until opt-in.
function soundscape() {
  const context = new AudioContext();
  const level = context.createGain();
  level.gain.value = 0;
  level.connect(context.destination);
  const buffer = context.createBuffer(1, context.sampleRate * 8, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  const wind = context.createBufferSource();
  wind.buffer = buffer;
  wind.loop = true;
  const filter = context.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 380;
  wind.connect(filter).connect(level);
  wind.start();

  const notes = [392, 587.33, 659.25, 880, 493.88];
  let i = 0;
  const ring = () => {
    const time = context.currentTime;
    filter.frequency.linearRampToValueAtTime(220 + Math.random() * 300, time + 4);
    const tone = context.createOscillator();
    tone.frequency.value = notes[i++ % notes.length];
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(0.15, time + 0.06);
    envelope.gain.exponentialRampToValueAtTime(0.0001, time + 6);
    tone.connect(envelope).connect(level);
    tone.start();
    tone.stop(time + 6);
  };
  const interval = setInterval(ring, 4900);
  level.gain.linearRampToValueAtTime(0.32, context.currentTime + 0.6);
  ring();
  return () => {
    clearInterval(interval);
    level.gain.setTargetAtTime(0, context.currentTime, 0.065);
    setTimeout(() => context.close(), 450);
  };
}

export default function Ambience() {
  const stop = useRef(null);
  const [on, setOn] = useState(false);
  function toggle() {
    if (on) stop.current();
    stop.current = on ? null : soundscape();
    setOn(!on);
  }
  useEffect(() => () => stop.current?.(), []);
  if (!window.AudioContext) return null;
  return (
    <button className="sound" onClick={toggle} aria-pressed={on} aria-label="Ambient sound">
      <span className="wave" aria-hidden="true">
        {[5, 12, 20, 10, 16, 8, 4].map((v, i) => (
          <i key={v} style={{ height: v, animationDelay: -i * 0.34 + 's' }} />
        ))}
      </span>
      Sound {on ? 'on' : 'off'}
    </button>
  );
}
