"use client";

import { useEffect, useState } from "react";

const LINES = [
  { mark: "$", text: 'product --start "a problem worth solving"', tone: "cmd" },
  { mark: "→", text: "talk to the people who live with it", tone: "step" },
  { mark: "→", text: "model the data, write the tests", tone: "step" },
  { mark: "→", text: "ship the backend, then add the intelligence", tone: "step" },
  { mark: "✓", text: "useful. reliable. shipped.", tone: "done" },
];

export default function Terminal() {
  const [done, setDone] = useState<string[]>([]);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
  const frame = window.requestAnimationFrame(() => {
    setDone(LINES.map((l) => l.text));
  });

  return () => {
    window.cancelAnimationFrame(frame);
  };
}
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      for (const line of LINES) {
        for (let i = 1; i <= line.text.length; i++) {
          if (cancelled) return;
          setCurrent(line.text.slice(0, i));
          await sleep(22);
        }
        setDone((d) => [...d, line.text]);
        setCurrent("");
        await sleep(320);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const typingIndex = done.length;

  return (
    <div className="term" role="img" aria-label="Animated terminal describing how I build products">
      <div className="term-bar">fidel@nairobi ~ build</div>
      <pre>
        {LINES.map((l, i) => {
          if (i < done.length)
            return (
              <div key={i}>
                <span className={`m-${l.tone}`}>{l.mark}</span> {l.text}
              </div>
            );
          if (i === typingIndex)
            return (
              <div key={i}>
                <span className={`m-${l.tone}`}>{l.mark}</span> {current}
                <span className="caret" />
              </div>
            );
          return null;
        })}
        {done.length === LINES.length && <span className="caret" />}
      </pre>
    </div>
  );
}
