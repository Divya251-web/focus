import { useEffect, useRef, useState } from "react";
import Timer from "./components/Timer.jsx";
import Settings from "./components/Settings.jsx";
import Stats from "./components/Stats.jsx";
import { addSession, loadStats, saveStats, viewStats } from "./stats.js";

// Keeps a typed value between 1 and 120 whole minutes.
const toMinutes = value => Math.min(120, Math.max(1, Math.floor(Number(value)) || 1));

export default function App() {
  const [durations, setDurations] = useState({ focus: "25", break: "5" });
  const [mode, setMode] = useState("focus");
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [stats, setStats] = useState(loadStats);
  const audio = useRef(null);

  useEffect(() => saveStats(stats), [stats]);

  function beep() {
    const ctx = audio.current;
    if (!ctx) return;
    const tone = ctx.createOscillator();
    const volume = ctx.createGain();
    volume.gain.value = 0.1;
    tone.connect(volume).connect(ctx.destination);
    tone.start();
    tone.stop(ctx.currentTime + 0.4);
  }

  useEffect(() => {
    if (!running) return;
    // Compare with the clock: browsers slow down timers in background tabs.
    const endsAt = Date.now() + secondsLeft * 1000;

    const id = setInterval(() => {
      const left = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
      setSecondsLeft(left);
      if (left > 0) return;

      clearInterval(id);
      beep();
      if (mode === "focus") setStats(s => addSession(s, toMinutes(durations.focus)));
      const next = mode === "focus" ? "break" : "focus";
      setMode(next);
      setSecondsLeft(toMinutes(durations[next]) * 60);
      setRunning(false);
    }, 250);

    return () => clearInterval(id); // cleanup on pause or reset
  }, [running]); // the other values cannot change while the timer runs

  function start() {
    // Browsers only allow sound after a click, so set it up here.
    if (!audio.current && window.AudioContext) audio.current = new AudioContext();
    audio.current?.resume();
    setRunning(true);
  }

  function reset() {
    setRunning(false);
    setSecondsLeft(toMinutes(durations[mode]) * 60);
  }

  function changeDuration(which, value) {
    setDurations(d => ({ ...d, [which]: value }));
    if (which === mode) setSecondsLeft(toMinutes(value) * 60);
  }

  return (
    <main>
      <h1>Focus</h1>
      <Timer
        mode={mode}
        secondsLeft={secondsLeft}
        running={running}
        onStart={start}
        onPause={() => setRunning(false)}
        onReset={reset}
      />
      <Settings durations={durations} disabled={running} onChange={changeDuration} />
      <Stats {...viewStats(stats)} />
    </main>
  );
}
