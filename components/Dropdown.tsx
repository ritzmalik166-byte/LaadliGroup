"use client";

import { useEffect, useId, useRef, useState } from "react";
import { icon } from "@/lib/site";

type Props = {
  labelId: string;
  name: string;
  options: string[];
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
};

// Custom select: a button that opens a keyboard-navigable listbox.
export default function Dropdown({ labelId, name, options, value, placeholder, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();

  const openList = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const close = (focusButton: boolean) => {
    setOpen(false);
    if (focusButton) btnRef.current?.focus();
  };
  const choose = (i: number) => {
    onChange(options[i]);
    close(true);
  };

  // Focus the list when it opens, and close on an outside press.
  useEffect(() => {
    if (!open) return;
    listRef.current?.focus({ preventScroll: true });
    const onDown = (e: PointerEvent) => { if (!rootRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep the highlighted option in view.
  useEffect(() => {
    if (open) listRef.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const move = (i: number) => setActive((i + options.length) % options.length);

  return (
    <div className="dropdown" ref={rootRef}>
      <button
        type="button"
        ref={btnRef}
        className={`dropdown__btn${value ? "" : " is-placeholder"}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelId}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); openList(); } }}
      >
        <span className="dropdown__value">{value || placeholder}</span>
        <img src={icon("chevron-down")} width={18} height={18} alt="" />
      </button>

      {open && (
        <ul
          className="dropdown__list"
          role="listbox"
          tabIndex={-1}
          ref={listRef}
          aria-labelledby={labelId}
          aria-activedescendant={`${id}-${active}`}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); move(active + 1); }
            else if (e.key === "ArrowUp") { e.preventDefault(); move(active - 1); }
            else if (e.key === "Home") { e.preventDefault(); setActive(0); }
            else if (e.key === "End") { e.preventDefault(); setActive(options.length - 1); }
            else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(active); }
            else if (e.key === "Escape") { e.preventDefault(); close(true); }
            else if (e.key === "Tab") close(false);
          }}
        >
          {options.map((o, i) => (
            <li
              key={o}
              id={`${id}-${i}`}
              role="option"
              aria-selected={o === value}
              className={i === active ? "is-active" : undefined}
              onClick={() => choose(i)}
              onPointerEnter={() => setActive(i)}
            >
              {o}
            </li>
          ))}
        </ul>
      )}
      <input type="hidden" name={name} value={value} />
    </div>
  );
}
