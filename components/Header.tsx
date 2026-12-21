"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { menu, site } from "@/lib/site";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Solid bar once the page has moved.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the menu item for the section in view.
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && menu.some((m) => m.href === `/#${e.target.id}`)) setActive(`/#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    menu.forEach((m) => {
      const target = document.querySelector(m.href.slice(1));
      if (target) spy.observe(target);
    });
    return () => spy.disconnect();
  }, []);

  // Mobile drawer: lock the page behind it, close on Escape or when the layout goes desktop.
  useEffect(() => {
    if (!open) return;
    document.body.classList.add("is-locked");
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    const onResize = () => { if (window.innerWidth > 1023) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.classList.remove("is-locked");
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? " is-scrolled" : ""}`} id="nav">
        <div className="nav__inner">
          <Link className="logo" href="/" aria-label="Laadli Group — home">
            <img className="logo__mark" src="/assets/brand/emblem.webp" width={46} height={46} alt="" />
            <span className="logo__text">
              <span className="logo__name">LAADLI GROUP</span>
              <span className="logo__sub">WHERE DREAMS COME HOME</span>
            </span>
          </Link>

          <nav className="nav__menu" aria-label="Primary">
            {menu.map((m) => (
              <a key={m.href} href={m.href} className={active === m.href ? "is-active" : undefined}>{m.label}</a>
            ))}
          </nav>

          <div className="nav__actions">
            <a className="nav__phone" href={site.phone.href}>{site.phone.nav}</a>
            <a className="btn btn--gold" href="/#visit">Book a Site Visit</a>
          </div>

          <button
            className="nav__toggle"
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="drawer"
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span />
          </button>
        </div>
      </header>

      {open && (
        <div className="drawer" id="drawer">
          <nav className="drawer__menu" aria-label="Mobile">
            {menu.map((m) => (
              <a key={m.href} href={m.href} onClick={() => setOpen(false)}>{m.label}</a>
            ))}
          </nav>
          <div className="drawer__foot">
            <a className="nav__phone" href={site.phone.href}>{site.phone.nav}</a>
            <a className="btn btn--gold btn--lg" href="/#visit" onClick={() => setOpen(false)}>Book a Site Visit</a>
          </div>
        </div>
      )}
    </>
  );
}
