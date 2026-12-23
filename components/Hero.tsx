"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { LOADED_EVENT } from "@/components/Loader";
import { heroFacts, icon, img, site } from "@/lib/site";

const INTRO_HOLD = 1700; // how long the opening line stays before the film takes over
const SETTLE_AFTER = 2200; // length of the fly-through transition

function Ctas({ onWatch, hidden }: { onWatch: () => void; hidden?: boolean }) {
  const tab = hidden ? -1 : undefined;
  return (
    <div className="hero__ctas">
      <a className="btn btn--gold btn--lg" href="#projects" tabIndex={tab}>
        Explore the residences <img src={icon("arrow-right-dark")} width={18} height={18} alt="" />
      </a>
      <button className="watch" type="button" onClick={onWatch} tabIndex={tab}>
        <span className="watch__ring"><img src={icon("play")} width={16} height={16} alt="" /></span>
        Watch the film
      </button>
    </div>
  );
}

export default function Hero() {
  const [state, setState] = useState<"intro" | "open">("intro");
  const [settled, setSettled] = useState(false);
  const [filmOpen, setFilmOpen] = useState(false);
  const [muted, setMuted] = useState(false);

  const heroRef = useRef<HTMLElement>(null);
  const maskRef = useRef<SVGSVGElement>(null);
  const maskTextRef = useRef<SVGTextElement>(null);
  const wordRef = useRef<HTMLParagraphElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const filmVideoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const opened = useRef(false);
  const visible = useRef(true);
  const filmOpenRef = useRef(false);

  const playBanner = useCallback(() => {
    const v = videoRef.current;
    if (!v || !visible.current || filmOpenRef.current) return;
    if (document.documentElement.classList.contains("is-loading")) return;
    v.play().catch((error) => {
      // Some browsers require a tap before they allow the soundtrack.
      if (error.name !== "NotAllowedError" || v.muted || !visible.current || filmOpenRef.current) return;
      v.muted = true;
      v.play().catch(() => {});
    });
  }, []);

  const toggleMusic = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    if (!video.muted) playBanner();
  };

  const openHero = useCallback(() => {
    if (opened.current) return;
    opened.current = true;
    setState("open");
    // Once the sheet has flown past, drop it so the film runs unobstructed.
    window.setTimeout(() => setSettled(true), SETTLE_AFTER);
  }, []);

  // Keep the cut-out letters exactly over the (invisible) HTML word.
  useEffect(() => {
    if (settled) return;
    const align = () => {
      const hero = heroRef.current, word = wordRef.current, text = maskTextRef.current, mask = maskRef.current;
      if (!hero || !word || !text || !mask) return;
      const h = hero.getBoundingClientRect();
      const w = word.getBoundingClientRect();
      const cx = w.left - h.left + w.width / 2;
      const cy = w.top - h.top + w.height / 2;
      text.setAttribute("x", String(cx));
      text.setAttribute("y", String(cy));
      mask.style.transformOrigin = `${cx}px ${cy}px`;
    };
    align();
    window.addEventListener("resize", align);
    window.addEventListener("load", align);
    document.fonts?.ready.then(align);
    return () => {
      window.removeEventListener("resize", align);
      window.removeEventListener("load", align);
    };
  }, [settled]);

  // Opening line → film, after a short hold (or straight away if the visitor scrolls).
  useEffect(() => {
    let timer = 0;
    let cancelled = false;
    // The opening titles (components/Loader.tsx) play first; the hold starts once they part.
    const loaded = new Promise<void>((resolve) => {
      if (!document.documentElement.classList.contains("is-loading")) resolve();
      else window.addEventListener(LOADED_EVENT, () => resolve(), { once: true });
    });
    loaded.then(() => {
      if (cancelled) return;
      timer = window.setTimeout(openHero, INTRO_HOLD);
    });
    const skip = () => { if (window.scrollY > 8) openHero(); };
    window.addEventListener("scroll", skip, { passive: true });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      window.removeEventListener("scroll", skip);
    };
  }, [openHero]);

  // Play the banner film, and pause it while it is off screen to save data and battery.
  useEffect(() => {
    const hero = heroRef.current, v = videoRef.current;
    if (!hero || !v) return;
    window.addEventListener(LOADED_EVENT, playBanner);
    const io = new IntersectionObserver(([e]) => {
      visible.current = e.isIntersecting;
      if (e.isIntersecting) playBanner(); else v.pause();
    }, { threshold: 0.05 });
    io.observe(hero);
    return () => {
      window.removeEventListener(LOADED_EVENT, playBanner);
      io.disconnect();
    };
  }, [playBanner]);

  // Film lightbox: plays the same film with sound and controls.
  const openFilm = () => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    openHero();
    setFilmOpen(true);
  };
  const closeFilm = useCallback(() => setFilmOpen(false), []);

  useEffect(() => {
    filmOpenRef.current = filmOpen;
    const film = filmVideoRef.current;
    if (!filmOpen || !film) return;
    document.body.classList.add("is-locked");
    videoRef.current?.pause();
    film.currentTime = 0;
    film.play().catch(() => {});
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeFilm(); };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("is-locked");
      film.pause();
      filmOpenRef.current = false;
      playBanner();
      lastFocus.current?.focus();
    };
  }, [filmOpen, closeFilm, playBanner]);

  return (
    <>
      <section className={`hero${settled ? " is-settled" : ""}`} id="hero" data-state={state} ref={heroRef}>
        <video
          className="hero__video"
          id="heroVideo"
          ref={videoRef}
          src="/video/hero-banner.mp4"
          poster={img("hero")}
          onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
          loop
          playsInline
          preload="auto"
        />

        <div className="hero__shade" aria-hidden="true">
          <span className="hero__shade-left" />
          <span className="hero__shade-bottom" />
          <span className="hero__shade-top" />
        </div>

        {/* Navy sheet with the word cut out of it, so the film shows through the letters */}
        {!settled && (
          <svg className="hero__mask" ref={maskRef} aria-hidden="true" focusable="false">
            <defs>
              <mask id="wordMask" maskUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
                <rect width="100%" height="100%" fill="#fff" />
                <text ref={maskTextRef} className="hero__word-svg" x="50%" y="40%" textAnchor="middle" dominantBaseline="central" fill="#000" suppressHydrationWarning>
                  VRINDAVAN
                </text>
              </mask>
            </defs>
            <rect width="100%" height="100%" fill="#14100c" mask="url(#wordMask)" />
          </svg>
        )}

        <div className="hero__stage">
          <button type="button" className="hero__music" onClick={toggleMusic}
            aria-label={muted ? "Play music" : "Mute music"}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 9h4l5-4v14l-5-4H3z" />
              {muted ? <path d="m16 10 5 5m0-5-5 5" /> : <path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14" />}
            </svg>
            {muted ? "Play music" : "Mute music"}
          </button>
          {/* Opening line */}
          {!settled && (
            <div className="hero__intro" aria-hidden="true">
              <p className="hero__eyebrow">{"LAADLI GROUP  ·  HOMES IN"}</p>
              <p className="hero__word" ref={wordRef}>VRINDAVAN</p>
              <p className="hero__tagline">Live in the rhythm of Braj.</p>
              <p className="hero__intro-copy">Contemporary homes in the land of Shri Krishna, shaped by the calm of the Yamuna.</p>
              <Ctas onWatch={openFilm} hidden />
            </div>
          )}

          {/* Banner copy over the film */}
          <div className="hero__copy" id="heroCopy">
            <h1 className="hero__title">Live in the rhythm of Braj.</h1>
            <p className="hero__lead">
              Contemporary homes in the land of Shri Krishna, shaped by the calm of the Yamuna, the colours of the peacock and the timeless spirit of Vrindavan.
            </p>
            <Ctas onWatch={openFilm} />
          </div>
        </div>

        <p className="hero__coords">{"27.58° N   77.70° E"}</p>
        <a className="hero__scroll" href="#story" aria-label="Scroll to content"><span>SCROLL</span><i /></a>

        <dl className="facts">
          {heroFacts.map((f) => (
            <div className="fact" key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      </section>

      <div
        className="film"
        id="film"
        hidden={!filmOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Laadli Govindvan walkthrough film"
        onClick={(e) => { if (e.target === e.currentTarget) closeFilm(); }}
      >
        <button className="film__close" type="button" aria-label="Close film" ref={closeRef} onClick={closeFilm}>Close</button>
        {/* Loaded only once the intro has finished (or the visitor asks for it), so it never competes with the banner */}
        <video id="filmVideo" ref={filmVideoRef} src={settled || filmOpen ? site.film : undefined} controls playsInline preload="metadata" />
      </div>
    </>
  );
}
