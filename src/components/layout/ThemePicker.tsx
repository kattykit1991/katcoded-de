"use client";

import { useEffect, useId, useRef, useState } from "react";
import { type Theme, themeStorageKey } from "@/lib/theme";
import styles from "./ThemePicker.module.css";

const choices = [
  { id: "cozy", name: "CUTE_COZY", description: "Soft colors, cozy vibes & a little chaos." },
  { id: "dark", name: "DARK_MAGICAL", description: "Mystical nights, magic & developer witchcraft." },
] as const;

export default function ThemePicker() {
  const menuId = useId();
  const picker = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<Theme>("cozy");

  useEffect(() => {
    if (!open) return;

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !picker.current?.contains(event.target)) setOpen(false);
    }

    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function closeMenu() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  function choose(theme: Theme) {
    document.documentElement.setAttribute("data-kat-theme", theme);
    setActive(theme);

    try {
      localStorage.setItem(themeStorageKey, theme);
    } catch {
      // Die Auswahl wirkt auch dann für die aktuelle Seite und interne Navigation.
    }

    closeMenu();
  }

  return (
    <div
      ref={picker}
      className={styles.picker}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          event.stopPropagation();
          closeMenu();
        }
      }}
    >
      <button
        type="button"
        ref={trigger}
        className={styles.trigger}
        aria-label="Choose your vibe"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => {
          setActive(document.documentElement.dataset.katTheme === "dark" ? "dark" : "cozy");
          setOpen(!open);
        }}
      >
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3a9 9 0 0 0 0 18h1.2a1.8 1.8 0 0 0 1.4-2.9 1.5 1.5 0 0 1 1.2-2.4H18a3 3 0 0 0 3-3C21 7.3 17 3 12 3Z" />
          <path d="M7.5 12h.01M10 7.5h.01M15 7.5h.01M18 11h.01" strokeWidth="2.5" />
        </svg>
      </button>
      <div id={menuId} className={styles.panel} hidden={!open} lang="en">
        <p className={styles.title}>Choose your vibe</p>
        <div className={styles.choices} role="group" aria-label="Choose your vibe">
          {choices.map(({ id, name, description }) => (
            <button type="button" key={id} className={styles.choice} aria-pressed={active === id} onClick={() => choose(id)}>
              <span className={styles.swatches} data-preview={id} aria-hidden="true" />
              <span className={styles.copy}>
                <span className={styles.name}>{name}</span>
                <span>{description}</span>
              </span>
              {active === id && <span className={styles.check} aria-hidden="true">✓</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
