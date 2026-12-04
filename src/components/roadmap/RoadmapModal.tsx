"use client";

import { useEffect, useRef } from "react";
import type { PublicRoadmapEntry } from "@/types/roadmap";
import dialogStyles from "../projects/ProjectModal.module.css";
import { RoadmapItemDetails, RoadmapProjectLabel } from "./RoadmapItem";
import styles from "./RoadmapItem.module.css";

export default function RoadmapModal({
  entry,
  statusTitle,
  onClose,
}: {
  entry: PublicRoadmapEntry | null;
  statusTitle?: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!entry || !dialog || dialog.open) return;

    dialog.scrollTop = 0;
    // showModal macht den Hintergrund inert und fokussiert das erste Bedienelement.
    dialog.showModal();
  }, [entry]);

  return (
    <dialog
      ref={dialogRef}
      className={dialogStyles.dialog}
      aria-labelledby="roadmap-modal-title"
      onClose={onClose}
    >
      {entry && (
        <>
          <div className={dialogStyles.toolbar}>
            <button type="button" className={dialogStyles.closeButton} onClick={() => dialogRef.current?.close()}>
              Schließen <span aria-hidden="true">✕</span>
            </button>
          </div>
          <div className={dialogStyles.content}>
            <header className={styles.dialogHeading}>
              <RoadmapProjectLabel project={entry.project} />
              <h2 id="roadmap-modal-title">{entry.title}</h2>
              <p><strong>Status:</strong> {statusTitle}</p>
            </header>
            <RoadmapItemDetails entry={entry} />
          </div>
        </>
      )}
    </dialog>
  );
}
