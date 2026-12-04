import type { Project } from "@/types/project";
import { DevelopmentLabel } from "./ProjectDevelopment";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
  onClick: (button: HTMLButtonElement) => void;
}

export default function ProjectCard({ project, onClick }: ProjectCardProps) {
  const isConcept = project.development === "concept";
  const topics = isConcept ? project.creativeFocus : project.technologies;

  return (
    <article className={styles.card}>
      <header className={styles.heading}>
        <h2>{project.title}</h2>
        <p>{project.kinds.join(" · ")}{project.learningProject && " · Lernprojekt"}</p>
      </header>

      <p>{project.shortDescription}</p>

      <ul aria-label="Status und Entwicklungsweise" className={styles.metadata}>
        <li className={styles.status}>{project.status}</li>
        <li><DevelopmentLabel development={project.development} /></li>
      </ul>

      <ul aria-label={isConcept ? "Kreative Schwerpunkte" : "Technologien"} className={styles.technologies}>
        {topics.map((topic) => <li key={topic}>{topic}</li>)}
      </ul>

      <button
        type="button"
        onClick={(event) => onClick(event.currentTarget)}
        aria-haspopup="dialog"
        aria-label={`Projekt ansehen: ${project.title}`}
        className={styles.openButton}
      >
        Projekt ansehen <span aria-hidden="true">→</span>
      </button>
    </article>
  );
}
