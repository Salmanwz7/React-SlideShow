
export default function ConfigPanel({
  photos,
  mode,
  setMode,
  theme,
  setTheme,
  onClose,
}) {
  return (
    <section>
      <h2>Config</h2>

      <button onClick={onClose}>Close</button>

      <h3>Mode</h3>

      <label>
        <input
          type="radio"
          name="mode"
          checked={mode === "manual"}
          onChange={() => setMode("manual")}
        />
        Manual
      </label>

      <label>
        <input
          type="radio"
          name="mode"
          checked={mode === "auto"}
          onChange={() => setMode("auto")}
        />
        Auto
      </label>

      <label>
        <input
          type="radio"
          name="mode"
          checked={mode === "random"}
          onChange={() => setMode("random")}
        />
        Random
      </label>

      <h3>Theme</h3>

      <select value={theme} onChange={(e) => setTheme(e.target.value)}>
        <option value="A">Theme A</option>
        <option value="B">Theme B</option>
        <option value="C">Theme C</option>
        <option value="D">Theme D</option>
        <option value="E">Theme E</option>
        <option value="F">Theme F</option>
      </select>

      {photos.length === 0 && <p>No photos loaded yet</p>}
    </section>
  );
}