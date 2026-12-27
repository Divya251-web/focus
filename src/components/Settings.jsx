export default function Settings({ durations, disabled, onChange }) {
  return (
    <section className="card row">
      {["focus", "break"].map(mode => (
        <label key={mode}>
          {mode === "focus" ? "Focus" : "Break"} (min)
          <input
            type="number"
            min="1"
            max="120"
            disabled={disabled}
            value={durations[mode]}
            onChange={e => onChange(mode, e.target.value)}
          />
        </label>
      ))}
    </section>
  );
}
