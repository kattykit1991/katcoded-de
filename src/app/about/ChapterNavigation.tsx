"use client";

import ThemedIcon from "@/components/layout/ThemedIcon";
import type { StaticImageData } from "next/image";
import { useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { uiIcons } from "@/lib/icons";
import styles from "./page.module.css";

const allChapters = "alle-kapitel";
const chapterChange = "about-chapter-change";

function subscribe(update: () => void) {
  window.addEventListener("hashchange", update);
  window.addEventListener("popstate", update);
  window.addEventListener(chapterChange, update);

  return () => {
    window.removeEventListener("hashchange", update);
    window.removeEventListener("popstate", update);
    window.removeEventListener(chapterChange, update);
  };
}

function readChapter() {
  return window.location.hash.slice(1);
}

function selectChapter(event: MouseEvent<HTMLAnchorElement>) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  event.preventDefault();
  const hash = event.currentTarget.hash;
  if (window.location.hash === hash) return;

  // Die URL bleibt teilbar, ohne dass der Browser zum Fragment scrollt.
  window.history.pushState(null, "", hash);
  window.dispatchEvent(new Event(chapterChange));
}

export default function ChapterNavigation({
  chapters,
  children,
}: {
  chapters: readonly { id: string; label: string; icon: StaticImageData }[];
  children: ReactNode[];
}) {
  const hash = useSyncExternalStore(subscribe, readChapter, () => null);
  const active = hash === allChapters || chapters.some(({ id }) => id === hash)
    ? hash
    : chapters[0].id;

  return (
    <>
      <nav className={styles.chapterNav} id="kapitel" tabIndex={-1} aria-label="About-Kapitel">
        <ul>
          {chapters.map(({ id, label, icon }) => (
            <li key={id}>
              <a className={styles.chapterLink} href={`#${id}`} onClick={selectChapter} aria-current={hash !== null && active === id ? "location" : undefined}>
                <ThemedIcon src={icon} width={24} height={24} className={styles.chapterIcon} />
                <span>{label}</span>
                <ThemedIcon src={uiIcons.chevronRight} width={16} height={16} className={styles.chapterChevron} />
              </a>
            </li>
          ))}
        </ul>
        <a className={styles.allLink} href={`#${allChapters}`} onClick={selectChapter} aria-current={active === allChapters ? "location" : undefined}>
          <ThemedIcon src={uiIcons.file} width={18} height={18} />
          Alle Kapitel lesen
        </a>
      </nav>
      <div className={styles.chapters} id={allChapters} data-navigable={hash !== null}>
        {chapters.map(({ id }, index) => (
          <div key={id} hidden={hash !== null && active !== allChapters && active !== id}>
            {children[index]}
          </div>
        ))}
      </div>
    </>
  );
}
