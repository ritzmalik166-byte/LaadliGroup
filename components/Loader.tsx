"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

export const LOADED_EVENT = "laadli:loaded";

/* A real peacock feather (mor pankh) photo, turned upright so its quill sits at the bottom. */
function Pankh() {
  return <img src="/assets/brand/mor-pankh-900.webp" width={695} height={900} alt="" decoding="async" />;
}

const FAN = [-60, -40, -20, 0, 20, 40, 60];
const FLOATS = [
  { x: "8%", y: "18%", a: -24 }, { x: "86%", y: "14%", a: 22 },
  { x: "12%", y: "70%", a: 16 }, { x: "84%", y: "66%", a: -18 },
];

/*
  Opening titles: a fan of peacock feathers opens behind the Laadli Group logo
  while a counter runs to 100, then the screen parts along a gold seam.
  Only transform and opacity animate, and the counter/bar are written straight
  to the DOM (no React re-render per frame), so it stays smooth.
*/
export default function Loader() {
  const [phase, setPhase] = useState<"run" | "exit" | "done">("run");
  const countRef = useRef<HTMLParagraphElement>(null);
  const barRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("is-loading")) { setPhase("done"); return; }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const MIN = reduced ? 500 : 3600;
    const CAP = 6000;
    const t0 = performance.now();
    let ready = false;
    (document.fonts?.ready ?? Promise.resolve()).then(() => { ready = true; });
    let raf = 0, timer = 0, last = -1;

    const tick = (t: number) => {
      const elapsed = t - t0;
      let p = 1 - Math.pow(1 - Math.min(1, elapsed / MIN), 2.2);
      if (!ready && elapsed < CAP) p = Math.min(p, 0.92);
      const n = Math.round(p * 100);
      if (n !== last) {
        last = n;
        if (countRef.current) countRef.current.textContent = String(n).padStart(3, "0");
        if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      }
      if (p < 1) { raf = requestAnimationFrame(tick); return; }
      setPhase("exit");
      root.classList.remove("is-loading");
      root.classList.add("is-loaded");
      window.dispatchEvent(new Event(LOADED_EVENT));
      timer = window.setTimeout(() => setPhase("done"), reduced ? 300 : 1900);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`loader loader--${phase}`} aria-hidden="true">
      <span className="loader__half loader__half--top" />
      <span className="loader__half loader__half--bottom" />
      <span className="loader__seam" />
      <div className="loader__stage">
        <span className="loader__glow" />
        <span className="loader__frame" />

        {FLOATS.map((f, i) => (
          <span key={i} className="loader__pankh loader__pankh--float" style={{ "--x": f.x, "--y": f.y, "--a": `${f.a}deg`, "--i": i } as CSSProperties}>
            <Pankh />
          </span>
        ))}

        <div className="loader__fan">
          {FAN.map((a, i) => (
            <span key={a} className="loader__pankh" style={{ "--a": `${a}deg`, "--i": i } as CSSProperties}>
              <Pankh />
            </span>
          ))}
        </div>

        <div className="loader__center">
          <img className="loader__logo" src="/assets/brand/logo.png" width={900} height={461} alt="" />
          <span className="loader__rule" />
        </div>

        <p className="loader__credit">A Laadli Group presentation</p>
        <p className="loader__count" ref={countRef}>000</p>
        <span className="loader__bar"><i ref={barRef} style={{ transform: "scaleX(0)" }} /></span>
      </div>
    </div>
  );
}
