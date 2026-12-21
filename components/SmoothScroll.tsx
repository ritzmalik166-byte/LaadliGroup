"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/*
  Smooth, eased scrolling across the whole site (Lenis). It drives the normal
  window scroll, so the scroll-linked effects in Motion.tsx keep working.
  Pauses while the loader, the film lightbox or the mobile menu lock the page,
  and is skipped for visitors who ask for reduced motion.
*/
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false, // phones keep their native momentum scrolling
      anchors: { offset: -90 }, // in-page links glide to their section, below the fixed header
      prevent: (node) => node.closest?.("iframe, .drawer, .film, [data-lenis-prevent]") != null,
    });

    let raf = 0;
    const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);

    // Stop while something locks the page.
    const html = document.documentElement, body = document.body;
    const sync = () => {
      const locked = html.classList.contains("is-loading") || body.classList.contains("is-locked") || body.style.overflow === "hidden";
      if (locked) lenis.stop(); else lenis.start();
    };
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    mo.observe(body, { attributes: true, attributeFilter: ["class", "style"] });

    return () => { cancelAnimationFrame(raf); mo.disconnect(); lenis.destroy(); };
  }, []);
  return null;
}
