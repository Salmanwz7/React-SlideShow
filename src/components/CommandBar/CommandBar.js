import { useEffect, useState } from "react";

const COMMANDS = [
  { label: "Theme A", run: (ctx) => ctx.setTheme("A") },
  { label: "Theme B", run: (ctx) => ctx.setTheme("B") },
  { label: "Theme C", run: (ctx) => ctx.setTheme("C") },
  { label: "Theme D", run: (ctx) => ctx.setTheme("D") },
  { label: "Theme E", run: (ctx) => ctx.setTheme("E") },
  { label: "Theme F", run: (ctx) => ctx.setTheme("F") },
  { label: "Mode Manual", run: (ctx) => ctx.setMode("manual") },
  { label: "Mode Auto", run: (ctx) => ctx.setMode("auto") },
  { label: "Mode Random", run: (ctx) => ctx.setMode("random") },
];

export default function CommandBar({ setTheme, setMode, onClose }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const matches = COMMANDS.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        setActiveIndex((i) => Math.min(i + 1, matches.length - 1));
      } else if (e.key === "ArrowUp") {
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && matches[activeIndex]) {
        matches[activeIndex].run({ setTheme, setMode });
        onClose();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [matches, activeIndex, setTheme, setMode, onClose]);

  return (
    <div className="command-overlay">
      <div className="command-box">
        <input
          autoFocus
          placeholder="Type a command..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
        />

        <ul className="command-list">
          {matches.map((cmd, i) => (
            <li
              key={cmd.label}
              className={`command-item ${i === activeIndex ? "active" : ""}`}
            >
              {cmd.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}