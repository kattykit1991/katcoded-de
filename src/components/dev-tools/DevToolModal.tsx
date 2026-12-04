"use client";

import { useEffect, useRef } from "react";
import dialogStyles from "../projects/ProjectModal.module.css";
import DevToolDetails from "./DevToolDetails";
import type { DevTool } from "./devTools";

export default function DevToolModal({ tool, onClose }: { tool: DevTool | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!tool || !dialog || dialog.open) return;

    // Jeder neue Einblick startet oben; Escape und der Schließen-Button teilen das close-Ereignis.
    dialog.scrollTop = 0;
    dialog.showModal();
  }, [tool]);

  return (
    <dialog
      ref={dialogRef}
      className={dialogStyles.dialog}
      aria-labelledby="dev-tool-modal-title"
      onClose={onClose}
    >
      {tool && (
        <>
          <div className={dialogStyles.toolbar}>
            <button type="button" className={dialogStyles.closeButton} onClick={() => dialogRef.current?.close()}>
              Schließen <span aria-hidden="true">✕</span>
            </button>
          </div>
          <div className={dialogStyles.content}>
            <header className={dialogStyles.heading}>
              <p>{tool.status}</p>
              <h2 id="dev-tool-modal-title">{tool.title}</h2>
            </header>
            <DevToolDetails id={tool.id} />
          </div>
        </>
      )}
    </dialog>
  );
}
