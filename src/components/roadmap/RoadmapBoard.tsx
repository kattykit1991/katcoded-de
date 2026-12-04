"use client";

import { useRef, useState } from "react";
import type { PublicRoadmapEntry, RoadmapStatus } from "@/types/roadmap";
import RoadmapItem from "./RoadmapItem";
import RoadmapModal from "./RoadmapModal";
import styles from "./RoadmapBoard.module.css";

const columns: { status: RoadmapStatus; title: string; icon: string; description: string }[] = [
  { status: "ideas", title: "Ideen", icon: "💡", description: "Brainblerpsis und mögliche zukünftige Entwicklungen, noch keine Versprechen." },
  { status: "planned", title: "Geplant", icon: "📋", description: "Vorhaben, die tatsächlich zur Umsetzung vorgesehen sind." },
  { status: "in-progress", title: "In Arbeit", icon: "🛠️", description: "Projekte und Themen, an denen ich derzeit entwickle, konzipiere oder experimentiere." },
  { status: "done", title: "Fertig", icon: "✨", description: "Erreichte Meilensteine und abgeschlossene Vorhaben." },
];

type OpenDetails = (entry: PublicRoadmapEntry, button: HTMLButtonElement) => void;

function RoadmapList({ entries, onOpenDetails }: { entries: PublicRoadmapEntry[]; onOpenDetails: OpenDetails }) {
  return (
    <ul className={styles.list}>
      {entries.map((entry) => (
        <li key={entry.id}><RoadmapItem entry={entry} onOpenDetails={onOpenDetails} /></li>
      ))}
    </ul>
  );
}

export default function RoadmapBoard({ entries }: { entries: PublicRoadmapEntry[] }) {
  const [selectedProject, setSelectedProject] = useState("");
  const [selectedEntry, setSelectedEntry] = useState<PublicRoadmapEntry | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  function openDetails(entry: PublicRoadmapEntry, button: HTMLButtonElement) {
    openerRef.current = button;
    setSelectedEntry(entry);
  }

  // Auch Projekte, deren Karten nur noch im Archiv liegen, bleiben auswählbar.
  const projects = Array.from(new Map(entries.map(({ projectId, project }) => [projectId, project.name])))
    .sort(([, first], [, second]) => first.localeCompare(second, "de"));
  const visibleEntries = entries.filter((entry) => !selectedProject || entry.projectId === selectedProject);
  const activeEntries = visibleEntries.filter((entry) => !entry.archived);
  const archivedEntries = visibleEntries.filter((entry) => entry.archived);

  return (
    <>
      <div className={styles.filter}>
        <label htmlFor="roadmap-project">Projekt auswählen</label>
        <select id="roadmap-project" value={selectedProject} onChange={(event) => setSelectedProject(event.target.value)}>
          <option value="">Alle Projekte</option>
          {projects.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select>
        <p className="sr-only" role="status">{activeEntries.length} Karten im Board, {archivedEntries.length} im Archiv.</p>
      </div>

      <section className={styles.board} aria-label="Roadmap-Board">
        {columns.map(({ status, title, icon, description }) => {
          const cards = activeEntries.filter((entry) => entry.status === status);

          return (
            <section key={status} className={styles.column} aria-labelledby={`roadmap-column-${status}`}>
              <header className={styles.columnHeader}>
                <div className={styles.columnTitle}>
                  <h2 id={`roadmap-column-${status}`}><span aria-hidden="true">{icon} </span>{title}</h2>
                  <span className={styles.count}>
                    {cards.length}<span className="sr-only"> {cards.length === 1 ? "Karte" : "Karten"}</span>
                  </span>
                </div>
                <p>{description}</p>
              </header>

              {cards.length > 0
                ? <RoadmapList entries={cards} onOpenDetails={openDetails} />
                : <p className={styles.empty}>Hier ist noch Platz für neue Blerpsis.</p>}
            </section>
          );
        })}
      </section>

      <section className={styles.archive} aria-labelledby="roadmap-archive">
        <h2 id="roadmap-archive">Meilenstein-Archiv</h2>
        <p>Was bereits Wirklichkeit geworden ist.</p>
        {archivedEntries.length > 0
          ? <RoadmapList entries={archivedEntries} onOpenDetails={openDetails} />
          : <p className={styles.empty}>Hier sammeln sich mit der Zeit die Meilensteine meiner Developer-Reise.</p>}
      </section>
      <RoadmapModal
        entry={selectedEntry}
        statusTitle={columns.find(({ status }) => status === selectedEntry?.status)?.title}
        onClose={() => {
          setSelectedEntry(null);
          openerRef.current?.focus({ preventScroll: true });
        }}
      />
    </>
  );
}
