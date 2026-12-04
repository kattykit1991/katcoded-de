import type { CSSProperties } from "react";
import type { PublicRoadmapEntry, RoadmapProject } from "@/types/roadmap";
import styles from "./RoadmapItem.module.css";

const dateFormatter = new Intl.DateTimeFormat("de-DE", { dateStyle: "long", timeZone: "UTC" });

function MilestoneDate({ label, date }: { label: string; date: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd><time dateTime={date}>{dateFormatter.format(new Date(`${date}T00:00:00Z`))}</time></dd>
    </div>
  );
}

export function RoadmapProjectLabel({ project }: { project: RoadmapProject }) {
  return (
    <span className={styles.project} style={{ "--roadmap-project-tint": project.color } as CSSProperties}>
      {project.name}
    </span>
  );
}

export function RoadmapItemDetails({ entry }: { entry: PublicRoadmapEntry }) {
  const { description, completedAt, archivedAt, links } = entry;

  return (
    <div className={styles.content}>
      <p>{description}</p>
      {(completedAt || archivedAt) && (
        <dl className={styles.dates}>
          {completedAt && <MilestoneDate label="Abschlussdatum" date={completedAt} />}
          {archivedAt && <MilestoneDate label="Archivierungsdatum" date={archivedAt} />}
        </dl>
      )}
      {links && links.length > 0 && (
        <ul className={styles.links}>
          {links.map(({ label, href }) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul>
      )}
    </div>
  );
}

export default function RoadmapItem({
  entry,
  onOpenDetails,
}: {
  entry: PublicRoadmapEntry;
  onOpenDetails: (entry: PublicRoadmapEntry, button: HTMLButtonElement) => void;
}) {
  return (
    <div className={styles.cardActions}>
      {/* Native Details behalten den Fokus am Summary und brauchen kein manuelles Fokusmanagement. */}
      <details className={styles.card}>
        <summary
          className={styles.summary}
          aria-label={`Kurzbeschreibung: ${entry.title} (${entry.project.name})`}
        >
          <RoadmapProjectLabel project={entry.project} />
          <span className={styles.title}>{entry.title}</span>
        </summary>
        <RoadmapItemDetails entry={entry} />
      </details>

      {/* Der separate Button liegt außerhalb von Details und löst dessen Umschalten nicht aus. */}
      <button
        type="button"
        className={styles.expandButton}
        aria-haspopup="dialog"
        aria-label={`Detaildialog öffnen: ${entry.title}`}
        title="Detaildialog öffnen"
        onClick={(event) => onOpenDetails(entry, event.currentTarget)}
      >
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
          strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6" />
        </svg>
      </button>
    </div>
  );
}
