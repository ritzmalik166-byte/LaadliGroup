"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
  All scroll animation for the site. Renders only the progress line.
    [data-reveal]            fade up (or ="clip" | "left" | "right" | "zoom" | "fade")
    [data-split]             headline rises word by word
    [data-count="1200"]      counts up when its revealed parent enters
    [data-parallax="0.12"]   image drifts against the scroll inside its frame
    [data-hscroll]           pinned section whose track scrolls sideways (desktop)
*/
export default function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Headlines: wrap each word so it can rise from behind a mask.
    document.querySelectorAll<HTMLElement>("[data-split]:not([data-split-done])").forEach((el) => {
      let index = 0;
      const walk = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment();
            (child.textContent ?? "").split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) { frag.append(" "); return; }
              const outer = document.createElement("span");
              outer.className = "w";
              const inner = document.createElement("span");
              inner.textContent = part;
              inner.style.setProperty("--w", String(index++));
              outer.append(inner);
              frag.append(outer);
            });
            child.replaceWith(frag);
          } else if (child.nodeType === Node.ELEMENT_NODE && (child as Element).tagName !== "BR") walk(child);
        });
      };
      walk(el);
      el.setAttribute("data-split-done", "");
    });

    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal], [data-split]"));

    // Stagger siblings that enter together.
    items.forEach((el) => {
      const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => c.hasAttribute("data-reveal") || c.hasAttribute("data-split"));
      const i = sibs.indexOf(el);
      if (i > 0) el.style.setProperty("--d", `${Math.min(i, 6) * 90}ms`);
    });

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      if (reduced || !target) return;
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1600);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN");
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          // Drop the curtain mask once it has opened, so shadows and overhanging children show.
          if (el.dataset.reveal === "clip") window.setTimeout(() => el.classList.add("is-done"), 2400);
          e.target.querySelectorAll<HTMLElement>("[data-count]").forEach(countUp);
          io.unobserve(e.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );
    items.forEach((el) => io.observe(el));

    // Scroll-linked motion: progress line, parallax and the sideways track.
    const bar = document.getElementById("scrollbar");
    const parallax = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const tracks = Array.from(document.querySelectorAll<HTMLElement>("[data-hscroll]"));
    const wide = window.matchMedia("(min-width: 1024px)");

    const measure = () => {
      tracks.forEach((sec) => {
        const track = sec.querySelector<HTMLElement>("[data-hscroll-track]");
        if (!track) return;
        const pinned = wide.matches && !reduced;
        sec.classList.toggle("is-pinned", pinned);
        const travel = Math.max(0, track.scrollWidth - window.innerWidth);
        sec.style.height = pinned ? `${window.innerHeight + travel}px` : "";
        sec.dataset.travel = String(travel);
        if (!pinned) track.style.transform = "";
      });
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      if (!reduced) {
        parallax.forEach((el) => {
          const r = (el.parentElement ?? el).getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const speed = Number(el.dataset.parallax) || 0.1;
          el.style.translate = `0 ${((r.top + r.height / 2 - vh / 2) * -speed).toFixed(1)}px`;
        });
      }
      tracks.forEach((sec) => {
        if (!sec.classList.contains("is-pinned")) return;
        const track = sec.querySelector<HTMLElement>("[data-hscroll-track]");
        const travel = Number(sec.dataset.travel) || 0;
        if (!track || !travel) return;
        const p = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / travel));
        track.style.transform = `translate3d(${(-p * travel).toFixed(1)}px, 0, 0)`;
        sec.style.setProperty("--p", p.toFixed(4));
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onResize = () => { measure(); update(); };

    measure();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("load", onResize);
    const late = window.setTimeout(onResize, 1200); // fonts and images settle

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.clearTimeout(late);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", onResize);
    };
  }, [pathname]);

  return <span className="scrollbar" id="scrollbar" aria-hidden="true" />;
}
