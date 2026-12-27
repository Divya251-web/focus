export default function Stats({ sessions, minutes, streak }) {
  return (
    <section className="card row stats">
      <div><strong>{sessions}</strong>sessions today</div>
      <div><strong>{minutes}</strong>focus minutes</div>
      <div><strong>{streak}</strong>day streak</div>
    </section>
  );
}
