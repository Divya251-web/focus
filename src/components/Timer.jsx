export default function Timer({ mode, secondsLeft, running, onStart, onPause, onReset }) {
  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  return (
    <section className="card timer">
      <p className="mode">{mode === "focus" ? "Focus session" : "Break"}</p>
      <div className="time" role="timer">{minutes}:{seconds}</div>
      <div className="row">
        {running
          ? <button onClick={onPause}>Pause</button>
          : <button onClick={onStart}>Start</button>}
        <button className="ghost" onClick={onReset}>Reset</button>
      </div>
    </section>
  );
}
