"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { gallery, icon } from "@/lib/site";

export default function Gallery() {
  const stripRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [edge, setEdge] = useState({ start: true, end: false });

  const slides = () => Array.from(stripRef.current?.querySelectorAll<HTMLElement>("figure") ?? []);

  const update = useCallback(() => {
    const strip = stripRef.current;
    const els = slides();
    if (!strip || !els.length) return;
    const x = strip.scrollLeft;
    const max = strip.scrollWidth - strip.clientWidth;
    const offset = (i: number) => els[i].offsetLeft - els[0].offsetLeft;
    // The slide whose start is nearest the current scroll position.
    let nearest = els.reduce((best, _, i) => (Math.abs(offset(i) - x) < Math.abs(offset(best) - x) ? i : best), 0);
    if (max > 0 && x >= max - 2) nearest = els.length - 1;
    setCurrent(nearest);
    setProgress(max > 0 ? Math.min(1, Math.max(0, x / max)) : 0);
    setEdge({ start: x <= 2, end: max <= 0 || x >= max - 2 });
  }, []);

  useEffect(() => {
    const strip = stripRef.current;
    if (!strip) return;
    let frame = 0;
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(update); };
    update();
    strip.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      strip.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const go = (i: number) => {
    const strip = stripRef.current;
    const els = slides();
    if (!strip || !els.length) return;
    const target = els[Math.max(0, Math.min(els.length - 1, i))];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    strip.scrollTo({
      left: Math.min(target.offsetLeft - els[0].offsetLeft, strip.scrollWidth - strip.clientWidth),
      behavior: reduced ? "auto" : "smooth",
    });
  };

  return (
    <section className="gallery" id="gallery">
      <div className="wrap">
        <div className="head">
          <div className="head__main">
            <p className="label" data-reveal><span>07</span>Gallery</p>
            <h2 className="h2 h2--teal" data-reveal>Glimpses of <em>Laadli living.</em></h2>
          </div>
          <div className="gallery__controls" data-reveal>
            <span className="gallery__count" id="galleryCount" aria-live="polite">{String(current + 1).padStart(2, "0")}</span>
            <span className="gallery__total">/ {String(gallery.length).padStart(2, "0")}</span>
            <button className="sq sq--outline" type="button" id="galleryPrev" aria-label="Previous image" disabled={edge.start} onClick={() => go(current - 1)}>
              <img src={icon("chevron-left")} width={20} height={20} alt="" />
            </button>
            <button className="sq sq--solid" type="button" id="galleryNext" aria-label="Next image" disabled={edge.end} onClick={() => go(current + 1)}>
              <img src={icon("chevron-right")} width={20} height={20} alt="" />
            </button>
          </div>
        </div>
      </div>

      <div
        className="filmstrip"
        id="filmstrip"
        ref={stripRef}
        tabIndex={0}
        aria-label="Gallery images"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
        }}
      >
        {gallery.map((g, i) => (
          <figure key={g.caption} style={{ "--r": g.ratio } as CSSProperties}>
            <img src={g.src} loading="lazy" alt={g.caption} />
            <figcaption><span>{String(i + 1).padStart(2, "0")}</span>{g.caption}</figcaption>
          </figure>
        ))}
      </div>

      <div className="wrap">
        {/* The bar is one slide-share wide, so it travels (n − 1) × its own width */}
        <div className="progress">
          <span id="galleryBar" style={{ width: `${100 / gallery.length}%`, transform: `translateX(${progress * (gallery.length - 1) * 100}%)` }} />
        </div>
      </div>
    </section>
  );
}
