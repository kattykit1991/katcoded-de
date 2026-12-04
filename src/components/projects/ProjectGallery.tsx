"use client";

import { useRef, useState } from "react";
import type { Project, ProjectRubric } from "@/types/project";
import { DevelopmentLegend } from "./ProjectDevelopment";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import styles from "./ProjectGallery.module.css";

interface ProjectGalleryProps {
  projects: Project[];
  initialRubric: "all" | ProjectRubric;
}

// Die Kategorien für meine Filterbuttons
const categories: { id: "all" | ProjectRubric; label: string }[] = [
  { id: "all", label: "Alle" },
  { id: "software", label: "Software" },
  { id: "product-design", label: "Product Design" },
  { id: "games", label: "Games" },
];

export default function ProjectGallery({ projects, initialRubric }: ProjectGalleryProps) {
  // Welcher Filter ist gerade aktiv?
  const [activeCategory, setActiveCategory] = useState(initialRubric);

  // Welches Projekt wurde angeklickt? null = keins
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const openerRef = useRef<HTMLButtonElement | null>(null);

  // Nur die Projekte raussuchen, die zum Filter passen
  // Bei "Alle" wird natürlich nichts rausgefiltert :D
  const filteredProjects = projects.filter((project) => {
    return activeCategory === "all" || project.rubric === activeCategory;
  });

  return (
    <section aria-label="Projektübersicht" className={styles.gallery}>
      <DevelopmentLegend />
      <div role="group" aria-label="Projekte filtern" className={styles.filters}>
        {/* Für jede Kategorie einen Button erstellen */}
        {categories.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            onClick={() => setActiveCategory(id)}
            aria-pressed={activeCategory === id}
            className={styles.filter}
          >
            {label}
          </button>
        ))}
      </div>

      <div className={styles.grid}>
        {/* Aus den passenden Projekten werden meine Projektkarten */}
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            // Beim Anklicken merken, welches Projekt ins Modal soll
            onClick={(button) => {
              openerRef.current = button;
              setSelectedProject(project);
            }}
          />
        ))}

        {/* Falls eine Kategorie noch leer ist 👻 */}
        {filteredProjects.length === 0 && (
          <p className={styles.empty}>Hier wohnen noch keine Projekte. 👻</p>
        )}
      </div>

      {/* Zeigt die Details zum angeklickten Projekt */}
      <ProjectModal
        project={selectedProject}
        // Beim Schließen die Auswahl wieder zurücksetzen
        onClose={() => {
          setSelectedProject(null);
          openerRef.current?.focus({ preventScroll: true });
        }}
      />
    </section>
  );
}
