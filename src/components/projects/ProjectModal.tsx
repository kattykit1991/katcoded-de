"use client";

import { useEffect, useRef } from "react";
import type { Project, ProjectRubric } from "@/types/project";
import { DevelopmentLabel } from "./ProjectDevelopment";
import styles from "./ProjectModal.module.css";

const rubricNames: Record<ProjectRubric, string> = {
  software: "Software Development",
  "product-design": "Product Design & Concept",
  games: "Game Development",
};

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!project || !dialog || dialog.open) return;

    // Der Dialog beginnt beim Titel. Der Schließen-Button bleibt beim Lesen erreichbar.
    dialog.scrollTop = 0;
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="project-modal-title"
      className={styles.dialog}
    >
      {project && (
        <>
          <div className={styles.toolbar}>
            <button type="button" ref={closeRef} onClick={() => dialogRef.current?.close()} className={styles.closeButton}>
              Schließen <span aria-hidden="true">✕</span>
            </button>
          </div>
          <div className={styles.content}>
            <header className={styles.heading}>
              <p lang="en">{rubricNames[project.rubric]}</p>
              <h2 id="project-modal-title">{project.title}</h2>
            </header>

            <dl className={styles.metadata}>
              <div><dt>Projektart</dt><dd>{project.kinds.join(" · ")}</dd></div>
              <div><dt>Status</dt><dd>{project.status}</dd></div>
              <div><dt>Entwicklungsweise</dt><dd><DevelopmentLabel development={project.development} detailed /></dd></div>
              {project.learningProject && <div><dt>Lernkontext</dt><dd>Lernprojekt</dd></div>}
              {project.version && <div><dt>Version</dt><dd>{project.version}</dd></div>}
            </dl>

            <section>
              <h3>Über das Projekt</h3>
              {project.description.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>

            <section>
              <h3>Mein persönlicher Beitrag</h3>
              {project.contribution.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </section>

            <section>
              <h3>{project.development === "concept" ? "Kreative Schwerpunkte" : "Technologien"}</h3>
              <ul className={styles.technologies}>
                {(project.development === "concept" ? project.creativeFocus : project.technologies)
                  .map((topic) => <li key={topic}>{topic}</li>)}
              </ul>
              {project.development === "concept" && <p><strong>Geplante Game Engine:</strong> {project.plannedEngine}</p>}
            </section>

            {(project.websiteUrl || project.githubUrl) && (
              <div className={styles.links}>
                {project.websiteUrl && (
                  <a href={project.websiteUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                    Website ansehen <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                    GitHub-Repository ansehen <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
